import { getVerticalBySlug } from '../data/verticalsData.js';
import { getCaseBySlug } from '../data/casesData.js';
import { getBlogPostBySlug } from '../data/blogPostsData.js';
import { normalizePathname } from './routesManifest.js';

export const NAV_TABS = {
  pt: [
    { key: 'home', label: 'Início', href: '/' },
    { key: 'landing', label: 'Sites & LPs', href: '/criacao-de-landing-page' },
    { key: 'web', label: 'Sistemas', href: '/desenvolvimento-de-sistemas-web' },
    { key: 'erp', label: 'ERPs', href: '/sistema-erp-sob-medida' },
    { key: 'ai', label: 'IA', href: '/automacao-e-agentes-de-ia' },
    { key: 'cases', label: 'Cases', href: '/cases' },
    { key: 'blog', label: 'Blog', href: '/blog' },
  ],
  en: [
    { key: 'home', label: 'Home', href: '/en' },
    { key: 'landing', label: 'Landing Pages', href: '/en/high-conversion-landing-pages' },
    { key: 'web', label: 'Web & SaaS', href: '/en/custom-web-development' },
    { key: 'erp', label: 'ERP', href: '/en/custom-erp-software' },
    { key: 'ai', label: 'AI Agents', href: '/en/ai-agents-and-automation' },
    { key: 'cases', label: 'Cases', href: '/en/case-studies' },
    { key: 'blog', label: 'Insights', href: '/en/insights' },
  ],
};

const TAB_INDEX = {
  home: 0,
  landing: 1,
  web: 2,
  erp: 3,
  ai: 4,
  cases: 5,
  blog: 6,
};

export function resolveRouteMeta(pathname = '/') {
  const path = normalizePathname(pathname);

  // PT routes
  if (path === '/') {
    return { path, locale: 'pt', tabKey: 'home', tabIndex: TAB_INDEX.home, depth: 0, watermark: 'VITRINE WEB' };
  }
  if (path === '/criacao-de-landing-page') {
    return { path, locale: 'pt', tabKey: 'landing', tabIndex: TAB_INDEX.landing, depth: 0, watermark: 'LANDING PAGES' };
  }
  if (path === '/desenvolvimento-de-sistemas-web') {
    return { path, locale: 'pt', tabKey: 'web', tabIndex: TAB_INDEX.web, depth: 0, watermark: 'SISTEMAS WEB' };
  }
  if (path === '/sistema-erp-sob-medida') {
    return { path, locale: 'pt', tabKey: 'erp', tabIndex: TAB_INDEX.erp, depth: 0, watermark: 'ERPS SOB MEDIDA' };
  }
  if (path === '/automacao-e-agentes-de-ia') {
    return { path, locale: 'pt', tabKey: 'ai', tabIndex: TAB_INDEX.ai, depth: 0, watermark: 'AGENTES DE IA' };
  }
  if (
    path === '/sites-para-clinicas-e-medicos' ||
    path === '/sites-para-marcenarias-e-arquitetura' ||
    path === '/sites-para-advogados-e-escritorios'
  ) {
    const vertical = getVerticalBySlug(path.slice(1));
    return {
      path,
      locale: 'pt',
      tabKey: 'landing',
      tabIndex: TAB_INDEX.landing,
      depth: 1,
      watermark: vertical ? vertical.watermark : 'LANDING PAGES',
    };
  }
  if (path === '/cases') {
    return { path, locale: 'pt', tabKey: 'cases', tabIndex: TAB_INDEX.cases, depth: 0, watermark: 'PORTFÓLIO' };
  }
  if (path.startsWith('/cases/')) {
    const slug = path.replace('/cases/', '');
    const project = getCaseBySlug(slug, 'pt');
    return {
      path,
      locale: 'pt',
      tabKey: 'cases',
      tabIndex: TAB_INDEX.cases,
      depth: 1,
      watermark: project ? project.pt.title.toUpperCase() : 'PORTFÓLIO',
    };
  }
  if (path === '/blog') {
    return { path, locale: 'pt', tabKey: 'blog', tabIndex: TAB_INDEX.blog, depth: 0, watermark: 'GUIAS & BLOG' };
  }
  if (path.startsWith('/blog/')) {
    const slug = path.replace('/blog/', '');
    const post = getBlogPostBySlug(slug, 'pt');
    return {
      path,
      locale: 'pt',
      tabKey: 'blog',
      tabIndex: TAB_INDEX.blog,
      depth: 1,
      watermark: post ? 'GUIA' : 'GUIAS & BLOG',
    };
  }

  // EN routes
  if (path === '/en') {
    return { path, locale: 'en', tabKey: 'home', tabIndex: TAB_INDEX.home, depth: 0, watermark: 'VITRINE WEB' };
  }
  if (path === '/en/high-conversion-landing-pages') {
    return { path, locale: 'en', tabKey: 'landing', tabIndex: TAB_INDEX.landing, depth: 0, watermark: 'LANDING PAGES' };
  }
  if (path === '/en/custom-web-development') {
    return { path, locale: 'en', tabKey: 'web', tabIndex: TAB_INDEX.web, depth: 0, watermark: 'CUSTOM WEB & SAAS' };
  }
  if (path === '/en/custom-erp-software') {
    return { path, locale: 'en', tabKey: 'erp', tabIndex: TAB_INDEX.erp, depth: 0, watermark: 'CUSTOM ERP' };
  }
  if (path === '/en/ai-agents-and-automation') {
    return { path, locale: 'en', tabKey: 'ai', tabIndex: TAB_INDEX.ai, depth: 0, watermark: 'AI AGENTS' };
  }
  if (path === '/en/case-studies') {
    return { path, locale: 'en', tabKey: 'cases', tabIndex: TAB_INDEX.cases, depth: 0, watermark: 'CASE STUDIES' };
  }
  if (path.startsWith('/en/case-studies/')) {
    const slug = path.replace('/en/case-studies/', '');
    const project = getCaseBySlug(slug, 'en');
    return {
      path,
      locale: 'en',
      tabKey: 'cases',
      tabIndex: TAB_INDEX.cases,
      depth: 1,
      watermark: project ? project.en.title.toUpperCase() : 'CASE STUDIES',
    };
  }
  if (path === '/en/insights') {
    return { path, locale: 'en', tabKey: 'blog', tabIndex: TAB_INDEX.blog, depth: 0, watermark: 'INSIGHTS' };
  }
  if (path.startsWith('/en/insights/')) {
    return { path, locale: 'en', tabKey: 'blog', tabIndex: TAB_INDEX.blog, depth: 1, watermark: 'INSIGHTS' };
  }

  return {
    path,
    locale: path.startsWith('/en') ? 'en' : 'pt',
    tabKey: null,
    tabIndex: -1,
    depth: 0,
    watermark: '404',
  };
}
