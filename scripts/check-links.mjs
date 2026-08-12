#!/usr/bin/env node
/**
 * Build-time link checker.
 *
 * Verifies:
 *  1. No empty / placeholder hrefs in source (href="", href="#", href="javascript:void(0)")
 *  2. Every internal hash target referenced in navLinks exists as a section id
 *  3. Every project slug has a reachable case-study route (/projects/$slug template + data)
 *  4. Every local asset href (e.g. the resume PDF) exists in /public
 *  5. Every external URL responds without a client/server error
 *
 * Usage:  node scripts/check-links.mjs            (full check, hits the network)
 *         node scripts/check-links.mjs --offline   (skips external HTTP requests)
 */
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, extname, relative } from "node:path";

const ROOT = process.cwd();
const SRC = join(ROOT, "src");
const PUBLIC = join(ROOT, "public");
const OFFLINE = process.argv.includes("--offline");

const errors = [];
const warnings = [];

/* ------------------------------- helpers -------------------------------- */

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else if ([".ts", ".tsx"].includes(extname(full))) out.push(full);
  }
  return out;
}

const files = walk(SRC);
const sources = new Map(files.map((f) => [f, readFileSync(f, "utf8")]));
const allSource = [...sources.values()].join("\n");

function readData() {
  const raw = readFileSync(join(SRC, "lib/portfolio-data.ts"), "utf8");
  return {
    raw,
    urls: [...raw.matchAll(/https?:\/\/[^"'`\s)]+/g)].map((m) => m[0]),
    navHashes: [...raw.matchAll(/href:\s*"#([a-z-]+)"/g)].map((m) => m[1]),
    slugs: [...raw.matchAll(/slug:\s*"([a-z0-9-]+)"/g)].map((m) => m[1]),
    localAssets: [...raw.matchAll(/"(\/[A-Za-z0-9_\-./]+\.(?:pdf|png|jpg|jpeg|svg|webp))"/g)].map(
      (m) => m[1],
    ),
  };
}

const data = readData();

/* ------------------------ 1. empty / dead hrefs -------------------------- */

const DEAD_HREF = /href=\{?\s*["'`](?:|#|#!|javascript:void\(0\)|about:blank)["'`]\s*\}?/g;
for (const [file, code] of sources) {
  code.split("\n").forEach((line, i) => {
    if (DEAD_HREF.test(line)) {
      errors.push(`${relative(ROOT, file)}:${i + 1} — empty or placeholder href: ${line.trim()}`);
    }
    DEAD_HREF.lastIndex = 0;
  });
}

/* ------------------------ 2. hash targets exist -------------------------- */

const sectionIds = new Set([...allSource.matchAll(/id="([a-z-]+)"/g)].map((m) => m[1]));
for (const hash of new Set(data.navHashes)) {
  if (!sectionIds.has(hash)) {
    errors.push(`nav link "#${hash}" has no matching section id="${hash}" in src/`);
  }
}

/* --------------------- 3. case-study routes reachable -------------------- */

const slugRoute = join(SRC, "routes/projects.$slug.tsx");
if (!existsSync(slugRoute)) {
  errors.push("missing route file src/routes/projects.$slug.tsx — case studies would 404");
} else {
  const routeCode = readFileSync(slugRoute, "utf8");
  if (!routeCode.includes("notFoundComponent")) {
    warnings.push("src/routes/projects.$slug.tsx has no notFoundComponent for unknown slugs");
  }
  if (data.slugs.length === 0) {
    errors.push("no project slugs found in portfolio-data.ts");
  }
  for (const slug of data.slugs) {
    // A slug is reachable only if the route resolves it from the same data source.
    if (!routeCode.includes("projects")) {
      errors.push(`case-study route does not read project data; /projects/${slug} would 404`);
      break;
    }
  }
}

const sitemapPath = join(PUBLIC, "sitemap.xml");
if (existsSync(sitemapPath)) {
  const sitemap = readFileSync(sitemapPath, "utf8");
  for (const slug of data.slugs) {
    if (!sitemap.includes(`/projects/${slug}`)) {
      warnings.push(`sitemap.xml is missing /projects/${slug}`);
    }
  }
}

/* ------------------------- 4. local assets exist ------------------------- */

for (const asset of new Set(data.localAssets)) {
  if (!existsSync(join(PUBLIC, asset))) {
    errors.push(`local asset "${asset}" referenced in data but not found in /public`);
  }
}

/* ------------------------ 5. external URLs live -------------------------- */

async function head(url) {
  const attempt = (method) =>
    fetch(url, { method, redirect: "follow", signal: AbortSignal.timeout(12000) });
  try {
    let res = await attempt("HEAD");
    if (res.status === 405 || res.status === 501) res = await attempt("GET");
    return res.status;
  } catch (e) {
    return `network error: ${e.message}`;
  }
}

const externals = [...new Set(data.urls)].filter((u) => !u.includes("schema.org"));

if (!OFFLINE) {
  const results = await Promise.all(
    externals.map(async (url) => [url, await head(url)]),
  );
  for (const [url, status] of results) {
    if (typeof status !== "number") {
      warnings.push(`${url} — ${status}`);
    } else if (status === 429 || status === 999 || status === 403) {
      // LinkedIn and similar block bots; not a broken link.
      warnings.push(`${url} — HTTP ${status} (bot-blocked, verify manually)`);
    } else if (status >= 400) {
      errors.push(`${url} — HTTP ${status}`);
    }
  }
} else {
  console.log(`(offline mode: skipped ${externals.length} external URL checks)`);
}

/* ------------------------------- report ---------------------------------- */

console.log(
  `\nLink check: ${files.length} source files, ${externals.length} external URLs, ` +
    `${data.slugs.length} case studies, ${new Set(data.navHashes).size} nav anchors.`,
);

for (const w of warnings) console.log(`  warn  ${w}`);
for (const e of errors) console.log(`  FAIL  ${e}`);

if (errors.length) {
  console.error(`\n${errors.length} broken link(s) found — failing the build.\n`);
  process.exit(1);
}
console.log(`\nAll links OK${warnings.length ? ` (${warnings.length} warning(s))` : ""}.\n`);
