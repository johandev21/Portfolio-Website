---
name: lighthouse-cli
description: Run headless Lighthouse audits directly from the terminal against the built Astro site and iterate until Performance, Accessibility, Best Practices, and SEO all reach 100.
---

# Terminal Lighthouse Performance Audits

Use this skill whenever auditing or optimizing Lighthouse scores (Performance, Accessibility, Best Practices, SEO) from the terminal.

## Commands

Always build first so `dist/` reflects the latest production bundle:

```bash
pnpm run build
pnpm run lighthouse
```

### Targeted fast iteration

Audit a single route and/or preset while iterating:

```bash
node scripts/lighthouse-audit.mjs --route=/ --preset=mobile
node scripts/lighthouse-audit.mjs --route=/en/ --preset=desktop
node scripts/lighthouse-audit.mjs --route=/project/memsystems --preset=mobile
```

## What `scripts/lighthouse-audit.mjs` checks

- Serves `dist/` locally with Brotli/Gzip compression and immutable cache headers for `/_astro/*` assets.
- Launches headless Chrome via `chrome-launcher` and runs Lighthouse (`lighthouse` CLI package) across **mobile** and **desktop** presets.
- Audits all four categories: `performance`, `accessibility`, `best-practices`, and `seo`.
- Prints LCP, CLS, TBT, and every failing audit ID + DOM snippet/URL for any category below 100.
- Exits `0` only when all audited routes and presets score `100 / 100 / 100 / 100`.

## Remediation Checklist

1. **Performance (100)**:
   - Minimize render-blocking CSS/JS; prefer `client:idle` or `client:visible` over `client:load` where possible.
   - Preload LCP fonts/images with `fetchpriority="high"`; avoid unnecessary preloads.
   - Serve AVIF/WebP with explicit `width`/`height` or `aspect-ratio` to keep CLS = `0`.
   - Keep total JS small and avoid main-thread hydration work on above-the-fold content.
2. **Accessibility (100)**:
   - Ensure WCAG AA contrast (4.5:1 normal text, 3:1 large text) in both light and dark modes.
   - Maintain sequential heading hierarchy (`h1` → `h2` → `h3`), unique landmark labels, and accessible names on all icon buttons and links.
3. **Best Practices (100)**:
   - Zero browser console errors (including React hydration mismatches) and zero 404 network requests.
   - Correct image aspect ratios and crisp resolution (no upscaling).
4. **SEO (100)**:
   - Valid `<title>`, `<meta name="description">`, `<html lang="...">`, crawlable `<a>` links, and valid `robots.txt`.
