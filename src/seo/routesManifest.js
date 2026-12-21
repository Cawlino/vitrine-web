import { caseStudies } from '../data/casesData.js';
import { verticalPages } from '../data/verticalsData.js';
import { blogPosts } from '../data/blogPostsData.js';

export const SITE_ORIGIN = 'https://agenciavitrineweb.com.br';
export const INDEXNOW_KEY = 'vitrineweb-indexnow-2026';

export function normalizePathname(pathname = '/') {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
}

function buildOrganizationNode(locale = 'pt') {
  const isEn = locale === 'en';
  return {
    '@type': ['ProfessionalService', 'Organization'],
    '@id': `${SITE_ORIGIN}/#organization`,
    name: 'Vitrine Web',
    alternateName: ['VitrineWeb', 'Agência Vitrine Web', 'Vitrine Web Software Engineering'],
    url: SITE_ORIGIN,
    logo: `${SITE_ORIGIN}/logo-vitrine-web.png`,
    image: `${SITE_ORIGIN}/logo-vitrine-web.png`,
    email: 'contact@agenciavitrineweb.com.br',
    telephone: '+554488680905',
    priceRange: '$$',
    description: isEn
      ? 'Boutique nearshore software engineering studio in Brazil building custom web applications, SaaS platforms, bespoke ERPs, AI agents, and high-conversion landing pages for US, European, and Brazilian companies.'
      : 'Fábrica de software e agência digital especializada em desenvolvimento de sistemas web sob medida, sites e landing pages de alta conversão, ERPs corporativos e agentes de Inteligência Artificial.',
    areaServed: isEn
      ? [
          { '@type': 'Country', name: 'United States' },
          { '@type': 'Country', name: 'Canada' },
          { '@type': 'Country', name: 'United Kingdom' },
          { '@type': 'Country', name: 'Brazil' },
          { '@type': 'Country', name: 'Portugal' },
        ]
      : [
          { '@type': 'Country', name: 'Brazil' },
          { '@type': 'Country', name: 'Portugal' },
        ],
    sameAs: [
      'https://www.linkedin.com/company/agencia-vitrine-web/',
      'https://clutch.co/profile/vitrine-web',
      'https://www.linkedin.com/in/danielbarrionuevo/',
      'https://www.linkedin.com/in/natanael-figueredo-balbo/',
      'https://www.instagram.com/danielbarriogomes/',
      'https://www.instagram.com/natanaelbalbo/',
    ],
    founder: [
      {
        '@type': 'Person',
        name: 'Daniel Barrionuevo',
        jobTitle: isEn ? 'Co-Founder & Principal Full-Stack Engineer' : 'Co-Fundador & Engenheiro de Software Full Stack',
        sameAs: 'https://www.linkedin.com/in/danielbarrionuevo/',
      },
      {
        '@type': 'Person',
        name: 'Natanael Balbo',
        jobTitle: isEn ? 'Co-Founder & Senior Full-Stack Engineer' : 'Co-Fundador & Engenheiro de Software Full Stack',
        sameAs: 'https://www.linkedin.com/in/natanael-figueredo-balbo/',
      },
    ],
  };
}

function buildBreadcrumbNode(url, items) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${item.path}`,
    })),
  };
}

function buildFaqNode(url, faqs) {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

const staticRoutes = [
  // ===================== PT CORE & SERVICES (5) =====================
  {
    path: '/',
    locale: 'pt',
    htmlLang: 'pt-BR',
    alternatePath: '/en',
    priority: '1.0',
    changefreq: 'weekly',
    ogImage: '/logo-vitrine-web.png',
    title: 'Vitrine Web | Sites, Sistemas Web, ERPs e IA Sob Medida',
    description:
      'A Vitrine Web cria sites para empresas, landing pages de alta conversão, sistemas web sob medida, ERPs e agentes de IA. Conheça nossos cases e fale no WhatsApp.',
    images: [
      { loc: '/logo-vitrine-web.png', title: 'Vitrine Web - Sistemas Web, Landing Pages, ERPs e IA' },
      { loc: '/thaissa-simitan.png', title: 'Case Thaíssa Simitan - Landing Page Clínica' },
      { loc: '/pacex.png', title: 'Case PaceX AI - Aplicativo com Inteligência Artificial' },
    ],
    buildSchema: (url) => ({
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode('pt'),
        {
          '@type': 'WebSite',
          '@id': `${SITE_ORIGIN}/#website`,
          url: `${SITE_ORIGIN}/`,
          name: 'Vitrine Web',
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
          inLanguage: 'pt-BR',
        },
        {
          '@type': 'ItemList',
          '@id': `${SITE_ORIGIN}/#services`,
          name: 'Serviços da Vitrine Web',
          itemListElement: [
            { '@type': 'Service', position: 1, name: 'Criação de Sites para Empresas e Landing Pages', url: `${SITE_ORIGIN}/criacao-de-landing-page` },
            { '@type': 'Service', position: 2, name: 'Desenvolvimento de Sistemas Web Sob Medida', url: `${SITE_ORIGIN}/desenvolvimento-de-sistemas-web` },
            { '@type': 'Service', position: 3, name: 'Sistema ERP & Gestão Empresarial Sob Medida', url: `${SITE_ORIGIN}/sistema-erp-sob-medida` },
            { '@type': 'Service', position: 4, name: 'Automação e Agentes de Inteligência Artificial', url: `${SITE_ORIGIN}/automacao-e-agentes-de-ia` },
          ],
        },
      ],
    }),
  },
  {
    path: '/criacao-de-landing-page',
    locale: 'pt',
    htmlLang: 'pt-BR',
    alternatePath: '/en/high-conversion-landing-pages',
    priority: '0.95',
    changefreq: 'weekly',
    ogImage: '/junior-moveis.png',
    title: 'Criação de Sites para Empresas e Landing Pages | Vitrine Web',
    description:
      'Criamos sites profissionais para empresas e landing pages de alta conversão que abrem em menos de 1,2s e geram contatos no WhatsApp. Veja cases e peça orçamento.',
    images: [
      { loc: '/thaissa-simitan.png', title: 'Landing Page Thaíssa Simitan - Psicologia Clínica' },
      { loc: '/junior-moveis.png', title: 'Landing Page Júnior Móveis Sob Medida' },
      { loc: '/dentista-cassiano.png', title: 'Landing Page Dr. Cassiano - Odontologia' },
    ],
    buildSchema: (url) => ({
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode('pt'),
        {
          '@type': 'Service',
          '@id': `${url}#service`,
          name: 'Criação de Sites para Empresas e Landing Pages de Alta Conversão',
          provider: { '@id': `${SITE_ORIGIN}/#organization` },
          description:
            'Desenvolvimento de sites profissionais para empresas e landing pages sob medida com carregamento ultrarrápido, SEO 100/100 e captação direta pelo WhatsApp.',
          areaServed: ['BR', 'PT'],
        },
        buildBreadcrumbNode(url, [
          { name: 'Início', path: '/' },
          { name: 'Sites e Landing Pages', path: '/criacao-de-landing-page' },
        ]),
      ],
    }),
  },
  {
    path: '/desenvolvimento-de-sistemas-web',
    locale: 'pt',
    htmlLang: 'pt-BR',
    alternatePath: '/en/custom-web-development',
    priority: '0.95',
    changefreq: 'weekly',
    ogImage: '/pacex.png',
    title: 'Desenvolvimento de Sistemas Web Sob Medida | Vitrine Web',
    description:
      'Criamos sistemas web personalizados, portais corporativos e plataformas SaaS em React, Node.js e TypeScript com propriedade total do código. Peça diagnóstico.',
    images: [{ loc: '/pacex.png', title: 'PaceX AI - Sistema Web e Inteligência Artificial' }],
    buildSchema: (url) => ({
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode('pt'),
        {
          '@type': 'Service',
          '@id': `${url}#service`,
          name: 'Desenvolvimento de Sistemas Web Sob Medida e SaaS',
          provider: { '@id': `${SITE_ORIGIN}/#organization` },
          description:
            'Engenharia de software full-stack para sistemas web personalizados, plataformas SaaS, dashboards analíticos e integrações via API.',
          areaServed: ['BR', 'PT'],
        },
        buildBreadcrumbNode(url, [
          { name: 'Início', path: '/' },
          { name: 'Sistemas Web Sob Medida', path: '/desenvolvimento-de-sistemas-web' },
        ]),
      ],
    }),
  },
  {
    path: '/sistema-erp-sob-medida',
    locale: 'pt',
    htmlLang: 'pt-BR',
    alternatePath: '/en/custom-erp-software',
    priority: '0.95',
    changefreq: 'weekly',
    ogImage: '/gestao-funcionarios.png',
    title: 'Sistema ERP e Gestão Empresarial Sob Medida | Vitrine Web',
    description:
      'Substitua planilhas e ERPs engessados por um sistema de gestão sob medida sem taxa por usuário. Centralize equipes, estoque e financeiro com migração segura.',
    images: [{ loc: '/gestao-funcionarios.png', title: 'Sistema ERP Sob Medida e Gestão Corporativa' }],
    buildSchema: (url) => ({
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode('pt'),
        {
          '@type': 'Service',
          '@id': `${url}#service`,
          name: 'Sistema ERP e Gestão Empresarial Sob Medida',
          provider: { '@id': `${SITE_ORIGIN}/#organization` },
          description:
            'Desenvolvimento de sistemas ERP sob demanda para controle de colaboradores, setores, estoque, financeiro e automação corporativa.',
          areaServed: ['BR', 'PT'],
        },
        buildBreadcrumbNode(url, [
          { name: 'Início', path: '/' },
          { name: 'Sistema ERP Sob Medida', path: '/sistema-erp-sob-medida' },
        ]),
      ],
    }),
  },
  {
    path: '/automacao-e-agentes-de-ia',
    locale: 'pt',
    htmlLang: 'pt-BR',
    alternatePath: '/en/ai-agents-and-automation',
    priority: '0.95',
    changefreq: 'weekly',
    ogImage: '/pacex.png',
    title: 'Automação e Agentes de IA para Empresas | Vitrine Web',
    description:
      'Implementamos agentes de Inteligência Artificial integrados ao WhatsApp, CRM, ERP e base de documentos (RAG) para reduzir custos e acelerar vendas. Fale conosco.',
    images: [{ loc: '/pacex.png', title: 'Agentes de IA e Automação Empresarial' }],
    buildSchema: (url) => ({
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode('pt'),
        {
          '@type': 'Service',
          '@id': `${url}#service`,
          name: 'Automação e Agentes de Inteligência Artificial para Empresas',
          provider: { '@id': `${SITE_ORIGIN}/#organization` },
          description:
            'Engenharia de agentes conversacionais de IA, pipelines RAG, automação de atendimento no WhatsApp e integração de LLMs a sistemas corporativos.',
          areaServed: ['BR', 'PT'],
        },
        buildBreadcrumbNode(url, [
          { name: 'Início', path: '/' },
          { name: 'Automação e Agentes de IA', path: '/automacao-e-agentes-de-ia' },
        ]),
        buildFaqNode(url, [
          {
            q: 'O agente de IA pode consultar dados do meu sistema ou planilha?',
            a: 'Sim. Conectamos o agente com segurança às suas APIs, banco de dados, CRM ou ERP para consultar disponibilidade, status de pedidos, catálogo e registrar leads automaticamente.',
          },
          {
            q: 'É possível transferir o atendimento da IA para um humano no WhatsApp?',
            a: 'Sim. Projetamos regras claras de transbordo para que casos comerciais complexos ou sensíveis sejam encaminhados imediatamente à sua equipe com o resumo completo da conversa.',
          },
          {
            q: 'Quais modelos de IA vocês integram?',
            a: 'Trabalhamos de forma agnóstica com Google Gemini, OpenAI (GPT) e Anthropic Claude, escolhendo o modelo com melhor relação velocidade, precisão e custo por token para cada fluxo.',
          },
        ]),
      ],
    }),
  },

  // ===================== PT HUBS: CASES & BLOG (2) =====================
  {
    path: '/cases',
    locale: 'pt',
    htmlLang: 'pt-BR',
    alternatePath: '/en/case-studies',
    priority: '0.85',
    changefreq: 'weekly',
    ogImage: '/pacex.png',
    title: 'Cases e Projetos Desenvolvidos | Vitrine Web',
    description:
      'Explore os projetos reais entregues pela Vitrine Web: aplicativos com IA, sistemas ERP sob medida, plataformas SaaS e landing pages com SEO 100/100.',
    buildSchema: (url) => ({
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode('pt'),
        buildBreadcrumbNode(url, [
          { name: 'Início', path: '/' },
          { name: 'Cases', path: '/cases' },
        ]),
      ],
    }),
  },
  {
    path: '/blog',
    locale: 'pt',
    htmlLang: 'pt-BR',
    alternatePath: '/en/insights',
    priority: '0.85',
    changefreq: 'weekly',
    ogImage: '/logo-vitrine-web.png',
    title: 'Guias de Software, SEO, ERP e IA para Empresas | Blog Vitrine Web',
    description:
      'Artigos práticos com faixas reais de investimento, comparativos de tecnologia, ERP sob medida, landing pages de alta conversão e agentes de IA.',
    buildSchema: (url) => ({
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode('pt'),
        buildBreadcrumbNode(url, [
          { name: 'Início', path: '/' },
          { name: 'Blog & Guias', path: '/blog' },
        ]),
      ],
    }),
  },

  // ===================== EN GLOBAL CORE & SERVICES (5) =====================
  {
    path: '/en',
    locale: 'en',
    htmlLang: 'en',
    alternatePath: '/',
    priority: '1.0',
    changefreq: 'weekly',
    ogImage: '/logo-vitrine-web.png',
    title: 'Vitrine Web | Nearshore Custom Software, ERP & AI Studio in Brazil',
    description:
      'Senior nearshore software house in Brazil (UTC-3). We build custom web apps, SaaS platforms, bespoke ERPs, AI agents, and high-converting landing pages for US & EU teams.',
    images: [
      { loc: '/logo-vitrine-web.png', title: 'Vitrine Web - Nearshore Custom Software & AI Engineering' },
      { loc: '/pacex.png', title: 'PaceX AI - Predictive AI Application' },
    ],
    buildSchema: (url) => ({
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode('en'),
        {
          '@type': 'WebSite',
          '@id': `${SITE_ORIGIN}/en#website`,
          url: `${SITE_ORIGIN}/en`,
          name: 'Vitrine Web — Nearshore Software Engineering',
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
          inLanguage: 'en',
        },
        {
          '@type': 'ItemList',
          '@id': `${SITE_ORIGIN}/en#services`,
          name: 'Vitrine Web Engineering Services',
          itemListElement: [
            { '@type': 'Service', position: 1, name: 'Custom Web & SaaS Development', url: `${SITE_ORIGIN}/en/custom-web-development` },
            { '@type': 'Service', position: 2, name: 'Custom ERP & Operations Software', url: `${SITE_ORIGIN}/en/custom-erp-software` },
            { '@type': 'Service', position: 3, name: 'Enterprise AI Agents & Automation', url: `${SITE_ORIGIN}/en/ai-agents-and-automation` },
            { '@type': 'Service', position: 4, name: 'High-Conversion Landing Pages', url: `${SITE_ORIGIN}/en/high-conversion-landing-pages` },
          ],
        },
      ],
    }),
  },
  {
    path: '/en/custom-web-development',
    locale: 'en',
    htmlLang: 'en',
    alternatePath: '/desenvolvimento-de-sistemas-web',
    priority: '0.95',
    changefreq: 'weekly',
    ogImage: '/pacex.png',
    title: 'Custom Web & SaaS Development | Nearshore Brazil — Vitrine Web',
    description:
      'Partner with senior full-stack engineers in Brazil (UTC-3) for React, Node.js, and TypeScript web applications, customer portals, and SaaS MVPs with 100% IP ownership.',
    buildSchema: (url) => ({
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode('en'),
        {
          '@type': 'Service',
          '@id': `${url}#service`,
          name: 'Nearshore Custom Web & SaaS Development',
          provider: { '@id': `${SITE_ORIGIN}/#organization` },
          description:
            'Full-stack React, TypeScript, Node.js, and cloud architecture for SaaS products, client portals, and B2B web systems.',
          areaServed: ['US', 'CA', 'GB', 'EU'],
        },
        buildBreadcrumbNode(url, [
          { name: 'Home', path: '/en' },
          { name: 'Custom Web Development', path: '/en/custom-web-development' },
        ]),
      ],
    }),
  },
  {
    path: '/en/custom-erp-software',
    locale: 'en',
    htmlLang: 'en',
    alternatePath: '/sistema-erp-sob-medida',
    priority: '0.95',
    changefreq: 'weekly',
    ogImage: '/gestao-funcionarios.png',
    title: 'Custom ERP & Internal Operations Software | Vitrine Web',
    description:
      'Replace fragile spreadsheets and per-seat SaaS bloat with a custom cloud ERP tailored to your workflows, RBAC governance, and reporting—built nearshore in Brazil.',
    buildSchema: (url) => ({
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode('en'),
        {
          '@type': 'Service',
          '@id': `${url}#service`,
          name: 'Custom ERP & Internal Operations Software',
          provider: { '@id': `${SITE_ORIGIN}/#organization` },
          description:
            'Bespoke cloud ERP software with zero per-seat fees, legacy spreadsheet migration, and role-based permissions.',
          areaServed: ['US', 'CA', 'GB', 'EU'],
        },
        buildBreadcrumbNode(url, [
          { name: 'Home', path: '/en' },
          { name: 'Custom ERP Software', path: '/en/custom-erp-software' },
        ]),
      ],
    }),
  },
  {
    path: '/en/ai-agents-and-automation',
    locale: 'en',
    htmlLang: 'en',
    alternatePath: '/automacao-e-agentes-de-ia',
    priority: '0.95',
    changefreq: 'weekly',
    ogImage: '/pacex.png',
    title: 'Enterprise AI Agents, RAG & Workflow Automation | Vitrine Web',
    description:
      'Production-grade AI agents, private RAG knowledge search, and automated B2B workflows integrated directly into your CRM, ERP, and APIs. Book a technical call.',
    buildSchema: (url) => ({
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode('en'),
        {
          '@type': 'Service',
          '@id': `${url}#service`,
          name: 'Enterprise AI Agents & Workflow Automation',
          provider: { '@id': `${SITE_ORIGIN}/#organization` },
          description:
            'Custom LLM integrations, RAG knowledge pipelines, and tool-calling AI agents built for measurable operational ROI.',
          areaServed: ['US', 'CA', 'GB', 'EU'],
        },
        buildBreadcrumbNode(url, [
          { name: 'Home', path: '/en' },
          { name: 'AI Agents & Automation', path: '/en/ai-agents-and-automation' },
        ]),
      ],
    }),
  },
  {
    path: '/en/high-conversion-landing-pages',
    locale: 'en',
    htmlLang: 'en',
    alternatePath: '/criacao-de-landing-page',
    priority: '0.9',
    changefreq: 'weekly',
    ogImage: '/junior-moveis.png',
    title: 'High-Conversion B2B & SaaS Landing Pages | Vitrine Web',
    description:
      'Bespoke, static-rendered React & Tailwind landing pages achieving 98–100 Lighthouse scores, sub-second mobile load times, and measurable paid-search conversion lift.',
    buildSchema: (url) => ({
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode('en'),
        {
          '@type': 'Service',
          '@id': `${url}#service`,
          name: 'High-Conversion B2B & SaaS Landing Pages',
          provider: { '@id': `${SITE_ORIGIN}/#organization` },
          description:
            'Custom-engineered static landing pages optimized for Core Web Vitals, technical SEO/GEO, and lead capture.',
          areaServed: ['US', 'CA', 'GB', 'EU'],
        },
        buildBreadcrumbNode(url, [
          { name: 'Home', path: '/en' },
          { name: 'High-Conversion Landing Pages', path: '/en/high-conversion-landing-pages' },
        ]),
      ],
    }),
  },

  // ===================== EN HUBS: CASE STUDIES & INSIGHTS (2) =====================
  {
    path: '/en/case-studies',
    locale: 'en',
    htmlLang: 'en',
    alternatePath: '/cases',
    priority: '0.85',
    changefreq: 'weekly',
    ogImage: '/pacex.png',
    title: 'Software Engineering Case Studies & Portfolio | Vitrine Web',
    description:
      'Review real production systems engineered by Vitrine Web: predictive AI apps, custom ERPs, gamified SaaS platforms, and 100/100 SEO landing pages.',
    buildSchema: (url) => ({
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode('en'),
        buildBreadcrumbNode(url, [
          { name: 'Home', path: '/en' },
          { name: 'Case Studies', path: '/en/case-studies' },
        ]),
      ],
    }),
  },
  {
    path: '/en/insights',
    locale: 'en',
    htmlLang: 'en',
    alternatePath: '/blog',
    priority: '0.85',
    changefreq: 'weekly',
    ogImage: '/logo-vitrine-web.png',
    title: 'Software Engineering, ERP & AI Insights | Vitrine Web',
    description:
      'Practical engineering articles, USD project cost benchmarks, ERP architecture comparisons, and applied AI guides written by the founding engineers at Vitrine Web.',
    buildSchema: (url) => ({
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode('en'),
        buildBreadcrumbNode(url, [
          { name: 'Home', path: '/en' },
          { name: 'Insights', path: '/en/insights' },
        ]),
      ],
    }),
  },
];

// ===================== GENERATED ROUTES FROM DATA MODULES =====================
const verticalRoutes = verticalPages.map((v) => ({
  path: v.path,
  locale: 'pt',
  htmlLang: 'pt-BR',
  alternatePath: null,
  priority: '0.9',
  changefreq: 'weekly',
  ogImage: v.ogImage,
  title: v.seoTitle,
  description: v.seoDescription,
  images: [{ loc: v.ogImage, title: v.seoTitle }],
  buildSchema: (url) => ({
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationNode('pt'),
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: `${v.h1Line1} ${v.h1Highlight}`,
        provider: { '@id': `${SITE_ORIGIN}/#organization` },
        description: v.seoDescription,
        areaServed: ['BR', 'PT'],
      },
      buildBreadcrumbNode(url, [
        { name: 'Início', path: '/' },
        { name: 'Sites e Landing Pages', path: '/criacao-de-landing-page' },
        { name: v.h1Line1, path: v.path },
      ]),
      buildFaqNode(url, v.faqs),
    ].filter(Boolean),
  }),
}));

const caseRoutesPt = caseStudies.map((c) => ({
  path: `/cases/${c.ptSlug}`,
  locale: 'pt',
  htmlLang: 'pt-BR',
  alternatePath: `/en/case-studies/${c.enSlug}`,
  priority: '0.8',
  changefreq: 'monthly',
  ogImage: c.desktopImage || c.image,
  title: c.pt.seoTitle,
  description: c.pt.seoDescription,
  images: [{ loc: c.desktopImage || c.image, title: c.pt.headline }],
  buildSchema: (url) => ({
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationNode('pt'),
      {
        '@type': 'CreativeWork',
        '@id': `${url}#case`,
        name: `${c.pt.title} — ${c.pt.headline}`,
        description: c.pt.summary,
        image: `${SITE_ORIGIN}${c.desktopImage || c.image}`,
        creator: { '@id': `${SITE_ORIGIN}/#organization` },
        inLanguage: 'pt-BR',
        url,
      },
      buildBreadcrumbNode(url, [
        { name: 'Início', path: '/' },
        { name: 'Cases', path: '/cases' },
        { name: c.pt.title, path: `/cases/${c.ptSlug}` },
      ]),
    ],
  }),
}));

const caseRoutesEn = caseStudies.map((c) => ({
  path: `/en/case-studies/${c.enSlug}`,
  locale: 'en',
  htmlLang: 'en',
  alternatePath: `/cases/${c.ptSlug}`,
  priority: '0.8',
  changefreq: 'monthly',
  ogImage: c.desktopImage || c.image,
  title: c.en.seoTitle,
  description: c.en.seoDescription,
  images: [{ loc: c.desktopImage || c.image, title: c.en.headline }],
  buildSchema: (url) => ({
    '@context': 'https://schema.org',
    '@graph': [
      buildOrganizationNode('en'),
      {
        '@type': 'CreativeWork',
        '@id': `${url}#case`,
        name: `${c.en.title} — ${c.en.headline}`,
        description: c.en.summary,
        image: `${SITE_ORIGIN}${c.desktopImage || c.image}`,
        creator: { '@id': `${SITE_ORIGIN}/#organization` },
        inLanguage: 'en',
        url,
      },
      buildBreadcrumbNode(url, [
        { name: 'Home', path: '/en' },
        { name: 'Case Studies', path: '/en/case-studies' },
        { name: c.en.title, path: `/en/case-studies/${c.enSlug}` },
      ]),
    ],
  }),
}));

const blogRoutes = blogPosts.map((post) => {
  const isEn = post.locale === 'en';
  return {
    path: post.path,
    locale: post.locale,
    htmlLang: isEn ? 'en' : 'pt-BR',
    alternatePath: post.alternatePath || null,
    priority: '0.8',
    changefreq: 'monthly',
    ogImage: '/logo-vitrine-web.png',
    title: post.seoTitle,
    description: post.seoDescription,
    buildSchema: (url) => ({
      '@context': 'https://schema.org',
      '@graph': [
        buildOrganizationNode(post.locale),
        {
          '@type': 'TechArticle',
          '@id': `${url}#article`,
          headline: post.title,
          description: post.seoDescription,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt || post.publishedAt,
          inLanguage: isEn ? 'en' : 'pt-BR',
          author: [
            { '@type': 'Person', name: 'Daniel Barrionuevo', url: 'https://www.linkedin.com/in/danielbarrionuevo/' },
            { '@type': 'Person', name: 'Natanael Balbo', url: 'https://www.linkedin.com/in/natanael-figueredo-balbo/' },
          ],
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
          mainEntityOfPage: url,
        },
        buildBreadcrumbNode(url, [
          { name: isEn ? 'Home' : 'Início', path: isEn ? '/en' : '/' },
          { name: isEn ? 'Insights' : 'Blog', path: isEn ? '/en/insights' : '/blog' },
          { name: post.title, path: post.path },
        ]),
        buildFaqNode(url, post.faqs),
      ].filter(Boolean),
    }),
  };
});

export const routesManifest = [
  ...staticRoutes,
  ...verticalRoutes,
  ...caseRoutesPt,
  ...caseRoutesEn,
  ...blogRoutes,
];

const routeMap = new Map(routesManifest.map((r) => [normalizePathname(r.path), r]));

export function getRouteMeta(pathname) {
  return routeMap.get(normalizePathname(pathname)) || null;
}

export function getCanonicalUrl(path) {
  const normalized = normalizePathname(path);
  return normalized === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${normalized}`;
}

export function getHreflangLinks(route) {
  const selfUrl = getCanonicalUrl(route.path);
  const altRoute = route.alternatePath ? getRouteMeta(route.alternatePath) : null;
  const altUrl = altRoute ? getCanonicalUrl(altRoute.path) : null;

  // Only emit cross-language alternate when the pair is strictly reciprocal
  const isReciprocal =
    altRoute &&
    altRoute.alternatePath &&
    normalizePathname(altRoute.alternatePath) === normalizePathname(route.path);

  if (route.locale === 'pt') {
    const links = [
      { hreflang: 'pt-BR', href: selfUrl },
      { hreflang: 'pt', href: selfUrl },
    ];
    if (isReciprocal && altUrl) {
      links.push({ hreflang: 'en', href: altUrl });
    }
    links.push({ hreflang: 'x-default', href: selfUrl });
    return links;
  }

  const links = [{ hreflang: 'en', href: selfUrl }];
  if (isReciprocal && altUrl) {
    links.push({ hreflang: 'pt-BR', href: altUrl });
    links.push({ hreflang: 'pt', href: altUrl });
    links.push({ hreflang: 'x-default', href: altUrl });
  } else {
    links.push({ hreflang: 'x-default', href: selfUrl });
  }
  return links;
}

export function getSwitchLocalePath(pathname) {
  const route = getRouteMeta(pathname);
  if (!route) return pathname.startsWith('/en') ? '/' : '/en';
  if (route.alternatePath) return route.alternatePath;
  return route.locale === 'en' ? '/' : '/en';
}
