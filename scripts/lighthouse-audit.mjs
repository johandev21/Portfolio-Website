import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, "../dist");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".mp4": "video/mp4",
};

const COMPRESSIBLE = new Set([
  ".html",
  ".css",
  ".js",
  ".mjs",
  ".json",
  ".svg",
  ".txt",
  ".xml",
]);

function startStaticServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const rawUrl = (req.url || "/").split("?")[0];
      let decodedPath;
      try {
        decodedPath = decodeURIComponent(rawUrl);
      } catch {
        res.writeHead(400);
        res.end("Bad Request");
        return;
      }

      let filePath = path.join(DIST_DIR, decodedPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, "index.html");
      } else if (
        !fs.existsSync(filePath) &&
        fs.existsSync(path.join(DIST_DIR, decodedPath, "index.html"))
      ) {
        filePath = path.join(DIST_DIR, decodedPath, "index.html");
      }

      if (!filePath.startsWith(DIST_DIR) || !fs.existsSync(filePath)) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not Found");
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[ext] || "application/octet-stream";
      const isImmutable = decodedPath.startsWith("/_astro/");
      const cacheControl = isImmutable
        ? "public, max-age=31536000, immutable"
        : ext === ".html"
          ? "no-cache"
          : "public, max-age=86400";

      const headers = {
        "Content-Type": contentType,
        "Cache-Control": cacheControl,
        "X-Content-Type-Options": "nosniff",
      };

      const acceptEncoding = req.headers["accept-encoding"] || "";
      const raw = fs.readFileSync(filePath);

      if (COMPRESSIBLE.has(ext) && acceptEncoding.includes("br")) {
        const compressed = zlib.brotliCompressSync(raw);
        headers["Content-Encoding"] = "br";
        headers["Vary"] = "Accept-Encoding";
        res.writeHead(200, headers);
        res.end(compressed);
      } else if (COMPRESSIBLE.has(ext) && acceptEncoding.includes("gzip")) {
        const compressed = zlib.gzipSync(raw);
        headers["Content-Encoding"] = "gzip";
        headers["Vary"] = "Accept-Encoding";
        res.writeHead(200, headers);
        res.end(compressed);
      } else {
        res.writeHead(200, headers);
        res.end(raw);
      }
    });

    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

function parseArgs(argv) {
  const routes = [];
  const formFactors = [];
  for (const arg of argv) {
    if (arg.startsWith("--route=")) {
      routes.push(arg.slice("--route=".length));
    } else if (arg.startsWith("--preset=")) {
      formFactors.push(arg.slice("--preset=".length));
    }
  }
  return {
    routes: routes.length
      ? routes
      : ["/", "/en/", "/project/memsystems", "/en/project/memsystems"],
    presets: formFactors.length ? formFactors : ["mobile", "desktop"],
  };
}

async function runAudit(url, preset, port) {
  const isDesktop = preset === "desktop";
  const config = {
    extends: "lighthouse:default",
    settings: {
      onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
      formFactor: isDesktop ? "desktop" : "mobile",
      screenEmulation: isDesktop
        ? {
            mobile: false,
            width: 1350,
            height: 940,
            deviceScaleFactor: 1,
            disabled: false,
          }
        : {
            mobile: true,
            width: 412,
            height: 823,
            deviceScaleFactor: 1.75,
            disabled: false,
          },
      throttling: isDesktop
        ? {
            rttMs: 40,
            throughputKbps: 10240,
            cpuSlowdownMultiplier: 1,
            requestLatencyMs: 0,
            downloadThroughputKbps: 0,
            uploadThroughputKbps: 0,
          }
        : undefined,
    },
  };

  const runnerResult = await lighthouse(
    url,
    {
      port,
      output: "json",
      logLevel: "error",
    },
    config,
  );

  if (!runnerResult?.lhr) {
    throw new Error(`No Lighthouse result for ${url} (${preset})`);
  }
  return runnerResult.lhr;
}

function summarizeFailingAudits(lhr) {
  const issues = [];
  for (const [catId, cat] of Object.entries(lhr.categories)) {
    const score = Math.round((cat.score ?? 0) * 100);
    if (score >= 100) continue;

    for (const ref of cat.auditRefs) {
      if (ref.weight === 0 && catId === "performance") continue;
      const audit = lhr.audits[ref.id];
      if (!audit) continue;
      if (audit.score === null || audit.score === 1) continue;
      if (audit.scoreDisplayMode === "notApplicable" || audit.scoreDisplayMode === "informative") continue;

      const items = audit.details?.items?.slice(0, 4)?.map((item) => {
        if (item.node?.snippet) return item.node.snippet;
        if (item.url) return `${item.url}${item.wastedBytes ? ` (${Math.round(item.wastedBytes / 1024)}KB)` : ""}`;
        if (item.description) return item.description;
        if (item.source) return `${item.source}: ${item.description ?? ""}`;
        return JSON.stringify(item).slice(0, 120);
      });

      issues.push({
        category: catId,
        id: ref.id,
        score: Math.round((audit.score ?? 0) * 100),
        title: audit.title,
        displayValue: audit.displayValue || "",
        items: items || [],
      });
    }
  }
  return issues;
}

async function main() {
  if (!fs.existsSync(DIST_DIR)) {
    console.error("dist/ directory not found. Run `pnpm run build` first.");
    process.exit(1);
  }

  const { routes, presets } = parseArgs(process.argv.slice(2));
  const { server, port: httpPort } = await startStaticServer();

  const chrome = await chromeLauncher.launch({
    chromeFlags: [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--disable-dev-shm-usage",
    ],
  });

  let allPerfect = true;

  try {
    console.log(`\nLighthouse Audit (serving dist/ at http://127.0.0.1:${httpPort})\n`);
    console.log(
      "Route".padEnd(28) +
        "Preset".padEnd(10) +
        "Perf".padEnd(7) +
        "A11y".padEnd(7) +
        "BestP".padEnd(7) +
        "SEO".padEnd(7) +
        "LCP / CLS / TBT",
    );
    console.log("-".repeat(88));

    for (const route of routes) {
      for (const preset of presets) {
        const url = `http://127.0.0.1:${httpPort}${route}`;
        const lhr = await runAudit(url, preset, chrome.port);

        const perf = Math.round((lhr.categories.performance.score ?? 0) * 100);
        const a11y = Math.round((lhr.categories.accessibility.score ?? 0) * 100);
        const bp = Math.round((lhr.categories["best-practices"].score ?? 0) * 100);
        const seo = Math.round((lhr.categories.seo.score ?? 0) * 100);

        const lcp = lhr.audits["largest-contentful-paint"]?.displayValue || "-";
        const cls = lhr.audits["cumulative-layout-shift"]?.displayValue || "-";
        const tbt = lhr.audits["total-blocking-time"]?.displayValue || "-";

        console.log(
          route.padEnd(28) +
            preset.padEnd(10) +
            String(perf).padEnd(7) +
            String(a11y).padEnd(7) +
            String(bp).padEnd(7) +
            String(seo).padEnd(7) +
            `${lcp} / ${cls} / ${tbt}`,
        );

        if (perf < 100 || a11y < 100 || bp < 100 || seo < 100) {
          allPerfect = false;
          const issues = summarizeFailingAudits(lhr);
          for (const issue of issues) {
            console.log(
              `  [${issue.category}] ${issue.id} (${issue.score}): ${issue.title}${issue.displayValue ? ` — ${issue.displayValue}` : ""}`,
            );
            for (const item of issue.items) {
              console.log(`      • ${item}`);
            }
          }
        }
      }
    }
  } finally {
    chrome.kill();
    server.close();
  }

  console.log("");
  if (allPerfect) {
    console.log("ALL AUDITS PASSED: 100 / 100 / 100 / 100!");
    process.exit(0);
  } else {
    console.log("Some audits scored below 100.");
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
