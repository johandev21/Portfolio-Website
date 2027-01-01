import { useEffect, useRef } from "react";

type ThemeMode = "light" | "dark";
type RGB = [number, number, number];

interface ProjectBannerCanvasProps {
  projectSlug: string;
}

interface FieldSample {
  density: number;
  accent: number;
}

interface PaletteStop {
  fill: string;
}

const DOT_PITCH = 5.0;
const MAX_DOT_RADIUS = 1.65;
const MIN_DOT_RADIUS = 0.28;
const LOGO_ZONE_HALF_W = 42;
const LOGO_ZONE_HALF_H = 49;

// Calm Glacier Accent OKLCH defaults aligned with PageBackground.astro
const DARK_HUE = 239;
const DARK_SECONDARY_HUE = 226;
const DARK_CHROMA = 0.048;
const DARK_LIGHTNESS = 0.34;

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function hash2D(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function linearToSrgbByte(c: number): number {
  const clamped = Math.max(0, Math.min(1, c));
  const encoded =
    clamped <= 0.0031308
      ? 12.92 * clamped
      : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
  return Math.round(encoded * 255);
}

function oklchToRgb(L: number, C: number, Hdeg: number): RGB {
  const hRad = (Hdeg * Math.PI) / 180;
  const a = C * Math.cos(hRad);
  const b = C * Math.sin(hRad);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l3 = l_ * l_ * l_;
  const m3 = m_ * m_ * m_;
  const s3 = s_ * s_ * s_;
  const rLin = +4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3;
  const gLin = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3;
  const bLin = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3;
  return [
    linearToSrgbByte(rLin),
    linearToSrgbByte(gLin),
    linearToSrgbByte(bLin),
  ];
}

function rgba(rgb: RGB, alpha: number): string {
  return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${clamp(alpha, 0, 1).toFixed(4)})`;
}

function readActiveTheme(): ThemeMode {
  if (typeof document === "undefined") return "dark";
  const explicit = document.documentElement.dataset.theme;
  if (explicit === "light" || explicit === "dark") {
    return explicit;
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function buildPaletteStops(theme: ThemeMode): PaletteStop[] {
  const stops: PaletteStop[] = [];
  const levels = 6;
  const accentVariants = 2;

  if (theme === "light") {
    for (let a = 0; a < accentVariants; a++) {
      const accentT = a === 0 ? 0 : 1;
      const hue = lerp(239, 226, accentT);
      const chroma = lerp(0.056, 0.044, accentT);
      for (let i = 0; i < levels; i++) {
        const t = i / (levels - 1);
        const lightness = lerp(0.64, 0.52, t);
        const alpha = lerp(0.28, 0.72, t);
        stops.push({ fill: rgba(oklchToRgb(lightness, chroma, hue), alpha) });
      }
    }
    return stops;
  }

  for (let a = 0; a < accentVariants; a++) {
    const accentT = a === 0 ? 0 : 1;
    const hue = lerp(DARK_HUE, DARK_SECONDARY_HUE, accentT);
    const chroma = lerp(DARK_CHROMA, DARK_CHROMA * 0.76, accentT);
    for (let i = 0; i < levels; i++) {
      const t = i / (levels - 1);
      const lightness = clamp(DARK_LIGHTNESS * lerp(0.84, 1.06, t), 0.18, 0.36);
      const alpha = lerp(0.28, 0.64, t);
      stops.push({ fill: rgba(oklchToRgb(lightness, chroma, hue), alpha) });
    }
  }
  return stops;
}

const LIGHT_STOPS = buildPaletteStops("light");
const DARK_STOPS = buildPaletteStops("dark");
const LIGHT_GROUND = oklchToRgb(0.946, 0.0092, 83);
const DARK_GROUND = oklchToRgb(0.179, 0.006, 223);

function computeCentralClearing(
  x: number,
  y: number,
  width: number,
  height: number,
): number {
  const cx = width * 0.5;
  const cy = height * 0.5;
  const innerRx = Math.max(LOGO_ZONE_HALF_W * 1.15, width * 0.14);
  const innerRy = Math.max(LOGO_ZONE_HALF_H * 1.1, height * 0.24);
  const outerRx = Math.max(LOGO_ZONE_HALF_W * 3.1, width * 0.48);
  const outerRy = Math.max(LOGO_ZONE_HALF_H * 2.55, height * 0.68);

  const dx = x - cx;
  const dy = y - cy;
  const innerDist = Math.hypot(dx / innerRx, dy / innerRy);
  const outerDist = Math.hypot(dx / outerRx, dy / outerRy);

  const coreClear = smoothstep(0.58, 1.72, innerDist);
  const haloLift = smoothstep(0.0, 1.0, outerDist);
  return coreClear * lerp(0.28, 1.0, haloLift);
}

function computeEdgeEnvelope(
  x: number,
  y: number,
  width: number,
  height: number,
): number {
  const nx = Math.abs((x / width) * 2 - 1);
  const ny = Math.abs((y / height) * 2 - 1);
  const flankPresence = smoothstep(0.06, 0.86, Math.hypot(nx * 0.92, ny * 0.58));
  const softCorner =
    1 - smoothstep(0.92, 1.28, Math.hypot(nx * 0.72, ny * 0.88)) * 0.18;
  return lerp(0.36, 1.0, flankPresence) * softCorner;
}

function sampleMemsystems(nx: number, ny: number, aspect: number): FieldSample {
  const ax = nx * aspect;
  const d1 = Math.hypot(ax + aspect * 0.62, ny + 0.18);
  const d2 = Math.hypot(ax - aspect * 0.64, ny - 0.22);

  const ripple1 = 0.5 + 0.5 * Math.cos(d1 * 21.0 - 0.4);
  const ripple2 = 0.5 + 0.5 * Math.cos(d2 * 18.5 + 0.7);
  const falloff1 = Math.exp(-d1 * 1.15);
  const falloff2 = Math.exp(-d2 * 1.15);

  const interference =
    (ripple1 * 0.54 + ripple2 * 0.46) *
    (0.55 + 0.45 * Math.max(falloff1, falloff2));
  const orbitalBridge = 0.5 + 0.5 * Math.sin((d1 - d2) * 14.0);
  const density = clamp(0.24 + interference * 0.52 + orbitalBridge * 0.18, 0, 1);
  const accent = clamp(0.18 + Math.abs(ripple1 - ripple2) * 0.78, 0, 1);
  return { density, accent };
}

function sampleTasklane(nx: number, ny: number): FieldSample {
  const sideStep = nx > 0 ? 0.14 : -0.14;
  const lanePos = (ny + 1) * 2.25 + sideStep;
  const laneIndex = Math.floor(lanePos);
  const laneLocal = lanePos - laneIndex;

  const bandBody =
    smoothstep(0.08, 0.22, laneLocal) * (1 - smoothstep(0.76, 0.9, laneLocal));
  const cadenceFreq = laneIndex % 2 === 0 ? 11.5 : 8.5;
  const cadencePhase = laneIndex * 1.45;
  const cadence = 0.5 + 0.5 * Math.cos(nx * cadenceFreq + cadencePhase);
  const cardSlot = smoothstep(0.18, 0.85, cadence);

  const density = clamp(0.2 + bandBody * (0.34 + cardSlot * 0.38), 0, 1);
  const accent = clamp(
    (laneIndex % 2 === 0 ? 0.2 : 0.75) + (1 - bandBody) * 0.25,
    0,
    1,
  );
  return { density, accent };
}

function sampleNimbo(nx: number, ny: number): FieldSample {
  const waveA = Math.sin(nx * 3.4 + 0.5) * 0.16;
  const waveB = Math.cos(nx * 6.2 - 1.1) * 0.065;
  const horizonDist = ny - (0.18 + waveA + waveB);

  const horizonBand = Math.exp(-Math.pow(horizonDist * 2.4, 2));
  const upperMist =
    smoothstep(0.15, -0.88, ny) * (0.5 + 0.5 * Math.sin(nx * 7.8 + ny * 5.2));
  const driftWave =
    0.5 + 0.5 * Math.sin((ny + waveA * 0.85) * 14.5 + Math.cos(nx * 4.2) * 0.8);

  const density = clamp(
    0.22 + horizonBand * 0.44 + upperMist * 0.28 + driftWave * 0.14,
    0,
    1,
  );
  const accent = clamp(
    smoothstep(-0.6, 0.75, ny) * 0.65 + (1 - horizonBand) * 0.28,
    0,
    1,
  );
  return { density, accent };
}

function sampleGestorRad(nx: number, ny: number, aspect: number): FieldSample {
  const gx = Math.abs(Math.sin(nx * aspect * 10.5));
  const gy = Math.abs(Math.sin(ny * 10.5));

  const majorX = Math.pow(gx, 2.2);
  const majorY = Math.pow(gy, 2.2);
  const gridCross = Math.max(majorX, majorY);
  const nodeIntersection = majorX * majorY;

  const pulse = 0.5 + 0.5 * Math.cos(Math.hypot(nx * aspect, ny) * 6.8);
  const density = clamp(
    0.2 + gridCross * 0.36 + nodeIntersection * 0.3 + pulse * 0.12,
    0,
    1,
  );
  const accent = clamp(
    0.22 + nodeIntersection * 0.62 + (1 - pulse) * 0.16,
    0,
    1,
  );
  return { density, accent };
}

function sampleFallbackDiagonal(nx: number, ny: number): FieldSample {
  const diag = (nx + ny) * 0.5;
  const grad = clamp(0.5 + diag * 0.45, 0, 1);
  const wave = 0.5 + 0.5 * Math.sin((nx - ny) * 7.5);
  return {
    density: clamp(0.24 + grad * 0.42 + wave * 0.22, 0, 1),
    accent: clamp(0.2 + (1 - grad) * 0.65, 0, 1),
  };
}

function sampleProjectField(
  slug: string,
  nx: number,
  ny: number,
  aspect: number,
): FieldSample {
  switch (slug) {
    case "memsystems":
      return sampleMemsystems(nx, ny, aspect);
    case "tasklane":
      return sampleTasklane(nx, ny);
    case "nimbo":
      return sampleNimbo(nx, ny);
    case "gestor-rad":
      return sampleGestorRad(nx, ny, aspect);
    default:
      return sampleFallbackDiagonal(nx, ny);
  }
}

function renderBanner(
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
  projectSlug: string,
  theme: ThemeMode,
): void {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const targetW = Math.max(1, Math.round(width * dpr));
  const targetH = Math.max(1, Math.round(height * dpr));

  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const ground = theme === "light" ? LIGHT_GROUND : DARK_GROUND;
  ctx.fillStyle = `rgb(${ground[0]},${ground[1]},${ground[2]})`;
  ctx.fillRect(0, 0, width, height);

  const aspect = width / Math.max(1, height);
  const stops = theme === "light" ? LIGHT_STOPS : DARK_STOPS;
  const levels = 6;
  const buckets: Array<Array<[number, number, number]>> = Array.from(
    { length: stops.length },
    () => [],
  );

  const cols = Math.ceil(width / DOT_PITCH) + 1;
  const rows = Math.ceil(height / DOT_PITCH) + 1;
  const offsetX = (width - (cols - 1) * DOT_PITCH) * 0.5;
  const offsetY = (height - (rows - 1) * DOT_PITCH) * 0.5;

  for (let row = 0; row < rows; row++) {
    const y = offsetY + row * DOT_PITCH;
    const ny = (y / height) * 2 - 1;

    for (let col = 0; col < cols; col++) {
      const x = offsetX + col * DOT_PITCH;
      if (x < -DOT_PITCH || x > width + DOT_PITCH) continue;

      const nx = (x / width) * 2 - 1;
      const clearing = computeCentralClearing(x, y, width, height);
      if (clearing <= 0.03) continue;

      const envelope = computeEdgeEnvelope(x, y, width, height);
      const { density, accent } = sampleProjectField(projectSlug, nx, ny, aspect);

      const grain = (hash2D(col * 1.13 + row * 0.37, row * 1.71) - 0.5) * 0.08;
      const weight = clamp((density + grain) * envelope * clearing, 0, 1);

      const radius = weight * MAX_DOT_RADIUS;
      if (radius < MIN_DOT_RADIUS) continue;

      const levelIdx = clamp(Math.floor(weight * levels), 0, levels - 1);
      const accentVariant = accent >= 0.58 ? 1 : 0;
      buckets[accentVariant * levels + levelIdx].push([x, y, radius]);
    }
  }

  for (let i = 0; i < stops.length; i++) {
    const dots = buckets[i];
    if (dots.length === 0) continue;
    ctx.fillStyle = stops[i].fill;
    ctx.beginPath();
    for (let j = 0; j < dots.length; j++) {
      const [dx, dy, r] = dots[j];
      ctx.moveTo(dx + r, dy);
      ctx.arc(dx, dy, r, 0, Math.PI * 2);
    }
    ctx.fill();
  }
}

export default function ProjectBannerCanvas({
  projectSlug,
}: ProjectBannerCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let lastWidth = 0;
    let lastHeight = 0;
    let lastTheme: ThemeMode | "" = "";

    const draw = (force = false) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nextTheme = readActiveTheme();
      if (
        !force &&
        Math.abs(rect.width - lastWidth) < 0.5 &&
        Math.abs(rect.height - lastHeight) < 0.5 &&
        nextTheme === lastTheme
      ) {
        return;
      }
      lastWidth = rect.width;
      lastHeight = rect.height;
      lastTheme = nextTheme;
      renderBanner(canvas, rect.width, rect.height, projectSlug, nextTheme);
    };

    draw(true);

    const resizeObserver = new ResizeObserver(() => draw(false));
    resizeObserver.observe(canvas);

    const themeObserver = new MutationObserver(() => draw(false));
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const colorSchemeQuery = window.matchMedia("(prefers-color-scheme: light)");
    const handleSchemeChange = () => draw(false);
    colorSchemeQuery.addEventListener("change", handleSchemeChange);

    return () => {
      resizeObserver.disconnect();
      themeObserver.disconnect();
      colorSchemeQuery.removeEventListener("change", handleSchemeChange);
    };
  }, [projectSlug]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="project-media-canvas pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
