import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import {
  INDEXNOW_KEY,
  SITE_ORIGIN,
  getCanonicalUrl,
  getHreflangLinks,
  routesManifest,
} from '../src/seo/routesManifest.js';
import { caseStudies } from '../src/data/casesData.js';
import { blogPosts } from '../src/data/blogPostsData.js';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const PUBLIC_DIR = path.resolve(ROOT_DIR, 'public');
const SSR_DIR = path.resolve(ROOT_DIR, '.ssr-temp');

function escapeAttr(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildRouteHtml(templateHtml, route, appHtml, { isNotFound = false } = {}) {
  const canonical = isNotFound ? `${SITE_ORIGIN}/404` : getCanonicalUrl(route.path);
  const ogImageUrl = `${SITE_ORIGIN}${route.ogImage || '/logo-vitrine-web.png'}`;
  const ogLocale = route.locale === 'en' ? 'en_US' : 'pt_BR';
  const htmlLang = route.htmlLang || (route.locale === 'en' ? 'en' : 'pt-BR');
  const hreflangs = isNotFound ? [] : getHreflangLinks(route);

  const hreflangTags = hreflangs
    .map((item) => `    <link rel="alternate" hreflang="${item.hreflang}" href="${escapeAttr(item.href)}" />`)
    .join('\n');

  const robotsContent = isNotFound
    ? 'noindex, follow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  const schemaJson = !isNotFound && route.buildSchema
    ? JSON.stringify(route.buildSchema(canonical))
    : null;

  const headInject = [
    `    <title>${escapeAttr(route.title)}</title>`,
    `    <meta name="description" content="${escapeAttr(route.description)}" />`,
    `    <meta name="robots" content="${robotsContent}" />`,
    !isNotFound ? `    <link rel="canonical" href="${escapeAttr(canonical)}" />` : '',
    hreflangTags,
    `    <meta property="og:type" content="${route.path.startsWith('/blog/') || route.path.startsWith('/en/insights/') ? 'article' : 'website'}" />`,
    `    <meta property="og:locale" content="${ogLocale}" />`,
    `    <meta property="og:url" content="${escapeAttr(canonical)}" />`,
    `    <meta property="og:site_name" content="Vitrine Web" />`,
    `    <meta property="og:title" content="${escapeAttr(route.title)}" />`,
    `    <meta property="og:description" content="${escapeAttr(route.description)}" />`,
    `    <meta property="og:image" content="${escapeAttr(ogImageUrl)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeAttr(route.title)}" />`,
    `    <meta name="twitter:description" content="${escapeAttr(route.description)}" />`,
    `    <meta name="twitter:image" content="${escapeAttr(ogImageUrl)}" />`,
    schemaJson ? `    <script type="application/ld+json">${schemaJson}</script>` : '',
  ]
    .filter(Boolean)
    .join('\n');

  let out = templateHtml.replace(/<html lang="[^"]*">/, `<html lang="${htmlLang}">`);
  out = out.replace(/<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/, `<!-- SEO_HEAD_START -->\n${headInject}\n    <!-- SEO_HEAD_END -->`);
  out = out.replace(/<div id="root"><\/div>/, `<div id="root">${appHtml}</div>`);

  return out;
}

function generateSitemapXml() {
  const today = new Date().toISOString().split('T')[0];
  const entries = routesManifest.map((route) => {
    const loc = getCanonicalUrl(route.path);
    const hreflangs = getHreflangLinks(route)
      .map(
        (h) =>
          `    <xhtml:link rel="alternate" hreflang="${h.hreflang}" href="${escapeXml(h.href)}" />`
      )
      .join('\n');

    const images = (route.images || [])
      .map(
        (img) =>
          `    <image:image>\n      <image:loc>${escapeXml(`${SITE_ORIGIN}${img.loc}`)}</image:loc>\n      <image:title>${escapeXml(img.title)}</image:title>\n    </image:image>`
      )
      .join('\n');

    return [
      '  <url>',
      `    <loc>${escapeXml(loc)}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <changefreq>${route.changefreq || 'weekly'}</changefreq>`,
      `    <priority>${route.priority || '0.8'}</priority>`,
      hreflangs,
      images,
      '  </url>',
    ]
      .filter(Boolean)
      .join('\n');
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.join('\n')}
</urlset>
`;
}

function generateLlmsTxt() {
  const ptServices = [
    '- [Home (Português - Brasil & Portugal)](https://agenciavitrineweb.com.br/): Sites para empresas, sistemas web sob medida, ERPs e agentes de IA.',
    '- [Criação de Sites e Landing Pages](https://agenciavitrineweb.com.br/criacao-de-landing-page): Páginas ultrarrápidas (<1,2s), SEO 100/100 e conversão via WhatsApp.',
    '- [Desenvolvimento de Sistemas Web Sob Medida](https://agenciavitrineweb.com.br/desenvolvimento-de-sistemas-web): SaaS, portais corporativos e APIs em React, Node.js e TypeScript.',
    '- [Sistema ERP Sob Medida](https://agenciavitrineweb.com.br/sistema-erp-sob-medida): Gestão empresarial sem taxa por usuário e migração de planilhas.',
    '- [Automação e Agentes de IA](https://agenciavitrineweb.com.br/automacao-e-agentes-de-ia): Agentes de IA integrados ao WhatsApp, RAG corporativo, CRM e ERP.',
    '- [Sites para Clínicas e Médicos](https://agenciavitrineweb.com.br/sites-para-clinicas-e-medicos): Conformidade CFM/CRP/CRO e SEO Local.',
    '- [Sites para Marcenarias e Arquitetura](https://agenciavitrineweb.com.br/sites-para-marcenarias-e-arquitetura): Galerias rápidas e simulador de orçamento.',
    '- [Sites para Advogados e Escritórios](https://agenciavitrineweb.com.br/sites-para-advogados-e-escritorios): Conformidade Provimento 205/2021 OAB.',
  ];

  const enServices = [
    '- [Global Home (English — Nearshore Brazil)](https://agenciavitrineweb.com.br/en): Senior nearshore custom software, ERP & AI studio aligned with US & EU time zones (UTC-3).',
    '- [Custom Web & SaaS Development](https://agenciavitrineweb.com.br/en/custom-web-development): React, TypeScript, Node.js, PostgreSQL platforms with 100% IP ownership.',
    '- [Custom ERP Software](https://agenciavitrineweb.com.br/en/custom-erp-software): Bespoke cloud ERP eliminating spreadsheets and per-seat SaaS licensing.',
    '- [Enterprise AI Agents & Automation](https://agenciavitrineweb.com.br/en/ai-agents-and-automation): Private RAG search, tool-calling agents, and workflow automation.',
    '- [High-Conversion Landing Pages](https://agenciavitrineweb.com.br/en/high-conversion-landing-pages): Statically pre-rendered 98–100 Lighthouse pages.',
  ];

  const casesLinks = caseStudies.map(
    (c) => `- [${c.en.title}](https://agenciavitrineweb.com.br/en/case-studies/${c.enSlug}) / [PT](https://agenciavitrineweb.com.br/cases/${c.ptSlug}): ${c.en.headline}`
  );

  const guidesLinks = blogPosts.map(
    (p) => `- [${p.title}](https://agenciavitrineweb.com.br${p.path})`
  );

  return `# Vitrine Web

> Founder-led nearshore software engineering studio based in Brazil (UTC-3), serving companies in Brazil, Portugal, the United States, Canada, the UK, and Europe. Founded by Daniel Barrionuevo and Natanael Balbo.

## Core Positioning
- **Brazil & Portugal (PT):** High-conversion company websites & landing pages, custom web applications, bespoke ERPs, and AI agents. Primary contact via WhatsApp (+55 44 8868-0905) or briefing form.
- **US, Canada & Europe (EN):** Nearshore custom software engineering (React, TypeScript, Node.js, Python, PostgreSQL/Supabase, Firebase, Applied AI / RAG) with 6+ hours of daily US Eastern time-zone overlap and 100% client IP ownership. Contact: contact@agenciavitrineweb.com.br.

## Services (English — Global)
${enServices.join('\n')}

## Serviços (Português — Brasil & Portugal)
${ptServices.join('\n')}

## Case Studies
${casesLinks.join('\n')}

## Pricing & Engineering Guides
${guidesLinks.join('\n')}
`;
}

function generateLlmsFullTxt() {
  const base = generateLlmsTxt();
  const detailedCases = caseStudies
    .map(
      (c) =>
        `### ${c.en.title} (${c.en.category})\n- URL (EN): ${SITE_ORIGIN}/en/case-studies/${c.enSlug}\n- URL (PT): ${SITE_ORIGIN}/cases/${c.ptSlug}\n- Stack: ${c.stack.join(', ')}\n- Summary: ${c.en.summary}\n- Solution: ${c.en.solution}\n`
    )
    .join('\n');

  const detailedGuides = blogPosts
    .map((p) => {
      const tableText = p.table
        ? `\n${p.table.caption}:\n` +
          p.table.rows.map((r) => `- ${r.join(' | ')}`).join('\n')
        : '';
      return `### ${p.title}\n- URL: ${SITE_ORIGIN}${p.path}\n- Summary: ${p.excerpt}${tableText}\n`;
    })
    .join('\n');

  return `${base}\n\n---\n\n## Detailed Case Studies\n\n${detailedCases}\n---\n\n## Detailed Guides & Market Benchmarks\n\n${detailedGuides}`;
}

function generateRobotsTxt() {
  return `User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

Sitemap: ${SITE_ORIGIN}/sitemap.xml
`;
}

async function main() {
  const ssrBundlePath = path.resolve(SSR_DIR, 'ssr-render.js');
  if (!fs.existsSync(ssrBundlePath)) {
    throw new Error(`SSR bundle not found at ${ssrBundlePath}`);
  }

  const templatePath = path.resolve(DIST_DIR, 'index.html');
  const templateHtml = fs.readFileSync(templatePath, 'utf8');
  const { renderRoute } = await import(pathToFileURL(ssrBundlePath).href);

  console.log(`⚡ Pre-rendering ${routesManifest.length} SSG routes...`);

  for (const route of routesManifest) {
    const appHtml = renderRoute(route.path);
    const fullHtml = buildRouteHtml(templateHtml, route, appHtml);
    const targetFile =
      route.path === '/'
        ? path.resolve(DIST_DIR, 'index.html')
        : path.resolve(DIST_DIR, route.path.slice(1), 'index.html');

    fs.mkdirSync(path.dirname(targetFile), { recursive: true });
    fs.writeFileSync(targetFile, fullHtml, 'utf8');
  }

  // Generate 404.html
  const notFoundHtml = buildRouteHtml(
    templateHtml,
    {
      path: '/404',
      locale: 'pt',
      htmlLang: 'pt-BR',
      title: 'Página não encontrada (404) | Vitrine Web',
      description: 'O endereço solicitado não foi encontrado no site da Vitrine Web.',
    },
    renderRoute('/404'),
    { isNotFound: true }
  );
  fs.writeFileSync(path.resolve(DIST_DIR, '404.html'), notFoundHtml, 'utf8');

  // Generate sitemap.xml, llms.txt, llms-full.txt, robots.txt, IndexNow key
  const sitemapXml = generateSitemapXml();
  const llmsTxt = generateLlmsTxt();
  const llmsFullTxt = generateLlmsFullTxt();
  const robotsTxt = generateRobotsTxt();

  for (const dir of [DIST_DIR, PUBLIC_DIR]) {
    fs.writeFileSync(path.resolve(dir, 'sitemap.xml'), sitemapXml, 'utf8');
    fs.writeFileSync(path.resolve(dir, 'llms.txt'), llmsTxt, 'utf8');
    fs.writeFileSync(path.resolve(dir, 'llms-full.txt'), llmsFullTxt, 'utf8');
    fs.writeFileSync(path.resolve(dir, 'robots.txt'), robotsTxt, 'utf8');
    fs.writeFileSync(path.resolve(dir, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY, 'utf8');
  }

  // Cleanup temp SSR directory
  fs.rmSync(SSR_DIR, { recursive: true, force: true });

  console.log(`✅ SSG complete: ${routesManifest.length} HTML routes + 404.html + sitemap.xml + llms.txt + IndexNow key generated.`);
}

main().catch((err) => {
  console.error('❌ SSG build failed:', err);
  process.exit(1);
});
