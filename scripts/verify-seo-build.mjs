import fs from 'fs';
import path from 'path';
import {
  INDEXNOW_KEY,
  getCanonicalUrl,
  getHreflangLinks,
  normalizePathname,
  routesManifest,
} from '../src/seo/routesManifest.js';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const errors = [];
const validPaths = new Set(routesManifest.map((r) => normalizePathname(r.path)));

function assert(condition, msg) {
  if (!condition) errors.push(msg);
}

console.log(`🔍 Verifying ${routesManifest.length} pre-rendered SSG routes in dist/...`);

for (const route of routesManifest) {
  const filePath =
    route.path === '/'
      ? path.resolve(DIST_DIR, 'index.html')
      : path.resolve(DIST_DIR, route.path.slice(1), 'index.html');

  assert(fs.existsSync(filePath), `Missing HTML file for ${route.path}: ${filePath}`);
  if (!fs.existsSync(filePath)) continue;

  const html = fs.readFileSync(filePath, 'utf8');

  // 1. Check non-empty SSR content inside #root
  const rootMatch = html.match(/<div id="root">([\s\S]*?)<\/div>\s*<\/body>/);
  const rootContent = rootMatch ? rootMatch[1] : '';
  const plainText = rootContent.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  assert(plainText.length >= 400, `${route.path}: pre-rendered body text too short (${plainText.length} chars)`);

  // 2. Single <h1>
  const h1Count = (rootContent.match(/<h1[\s>]/g) || []).length;
  assert(h1Count === 1, `${route.path}: expected exactly 1 <h1>, found ${h1Count}`);

  // 3. Title, Description, Canonical
  assert(html.includes(`<title>`), `${route.path}: missing <title>`);
  assert(html.includes(`<meta name="description"`), `${route.path}: missing meta description`);
  const expectedCanonical = getCanonicalUrl(route.path);
  assert(
    html.includes(`<link rel="canonical" href="${expectedCanonical}"`),
    `${route.path}: missing or mismatched canonical (${expectedCanonical})`
  );

  // 4. Hreflang tags
  for (const h of getHreflangLinks(route)) {
    assert(
      html.includes(`hreflang="${h.hreflang}" href="${h.href}"`),
      `${route.path}: missing hreflang ${h.hreflang} -> ${h.href}`
    );
  }

  // 5. Valid JSON-LD
  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert(ldMatches.length >= 1, `${route.path}: missing JSON-LD script`);
  for (const m of ldMatches) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      errors.push(`${route.path}: invalid JSON-LD (${e.message})`);
    }
  }

  // 6. Internal link integrity check
  const hrefMatches = [...rootContent.matchAll(/href="(\/[^"#?]*)/g)];
  for (const m of hrefMatches) {
    const target = normalizePathname(m[1]);
    if (target.startsWith('/assets/') || target.endsWith('.png') || target.endsWith('.jpg') || target.endsWith('.xml')) {
      continue;
    }
    assert(validPaths.has(target), `${route.path}: broken internal link -> ${target}`);
  }
}

// 7. Auxiliary files
assert(fs.existsSync(path.resolve(DIST_DIR, '404.html')), 'Missing dist/404.html');
assert(fs.existsSync(path.resolve(DIST_DIR, 'llms.txt')), 'Missing dist/llms.txt');
assert(fs.existsSync(path.resolve(DIST_DIR, 'llms-full.txt')), 'Missing dist/llms-full.txt');
assert(fs.existsSync(path.resolve(DIST_DIR, 'robots.txt')), 'Missing dist/robots.txt');
assert(fs.existsSync(path.resolve(DIST_DIR, `${INDEXNOW_KEY}.txt`)), `Missing IndexNow key file`);

const sitemapPath = path.resolve(DIST_DIR, 'sitemap.xml');
assert(fs.existsSync(sitemapPath), 'Missing dist/sitemap.xml');
if (fs.existsSync(sitemapPath)) {
  const sm = fs.readFileSync(sitemapPath, 'utf8');
  const urlCount = (sm.match(/<url>/g) || []).length;
  assert(
    urlCount === routesManifest.length,
    `dist/sitemap.xml expected ${routesManifest.length} <url> entries, got ${urlCount}`
  );
  assert(sm.includes('xhtml:link'), 'dist/sitemap.xml missing hreflang xhtml:link tags');
}

if (errors.length > 0) {
  console.error(`\n❌ SEO build verification failed with ${errors.length} error(s):`);
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}

console.log(`✅ All ${routesManifest.length} SSG pages, hreflang pairs, JSON-LD blocks, sitemap.xml, llms.txt, and internal links passed verification!`);
