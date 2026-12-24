export type Locale = "es" | "en";

export const DEFAULT_LOCALE: Locale = "es";
export const LOCALES: readonly Locale[] = ["es", "en"] as const;

function splitHash(path: string): { pathname: string; hash: string } {
  const hashIndex = path.indexOf("#");
  if (hashIndex === -1) {
    return { pathname: path, hash: "" };
  }
  return {
    pathname: path.slice(0, hashIndex),
    hash: path.slice(hashIndex),
  };
}

function stripLocalePrefix(pathname: string): string {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  if (normalized === "/en" || normalized === "/en/") {
    return "/";
  }
  if (normalized.startsWith("/en/")) {
    return normalized.slice(3);
  }
  return normalized;
}

export function getLocalizedPath(locale: Locale, path = "/"): string {
  const { pathname, hash } = splitHash(path || "/");
  const basePath = stripLocalePrefix(pathname || "/");

  if (locale === "en") {
    const enPath = basePath === "/" ? "/en/" : `/en${basePath}`;
    return `${enPath}${hash}`;
  }

  return `${basePath}${hash}`;
}

export function getSwitchLocalePath(
  currentPathname: string,
  targetLocale: Locale,
  hash = "",
): string {
  const { pathname } = splitHash(currentPathname || "/");
  const normalizedHash = hash
    ? hash.startsWith("#")
      ? hash
      : `#${hash}`
    : "";
  return getLocalizedPath(targetLocale, `${pathname}${normalizedHash}`);
}
