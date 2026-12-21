import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { LeadBriefingSection } from '../../components/LeadBriefingSection';
import { Footer } from '../../components/Footer';

const EN_SERVICE_CONTENT = {
  'en-web': {
    path: '/en/custom-web-development',
    slug: 'en-web',
    watermark: 'CUSTOM WEB & SAAS',
    badge: 'Nearshore Brazil • React • TypeScript • Node.js • PostgreSQL',
    h1: 'Custom Web Applications & SaaS Engineering',
    subtitle:
      'We design, architect, and ship scalable B2B web platforms, customer portals, and SaaS MVPs with senior Brazilian engineers working in your time zone.',
    defaultService: 'Custom Web Application / SaaS',
    guideHref: '/en/insights/custom-software-development-cost-guide',
    guideLabel: 'Read our 2026 USD Cost Guide',
    caseHref: '/en/case-studies/adventista-play',
    caseLabel: 'Case Study: Adventista Play SaaS',
    capabilities: [
      { title: 'SaaS MVPs & Multi-Tenant Architecture', desc: 'Go from technical specification to live staging MVP in 5–8 weeks with clean authentication, Stripe/RevenueCat billing, and tenant isolation.' },
      { title: 'Customer Portals & Real-Time Dashboards', desc: 'Fast, strongly typed React + TypeScript interfaces connected to PostgreSQL, Supabase, or REST/GraphQL APIs.' },
      { title: 'Legacy Modernization & API Integrations', desc: 'Refactor brittle monolithic tools into clean cloud-native web apps integrated with your CRM, ERP, and payment gateways.' },
      { title: '100% Code Ownership & CI/CD', desc: 'Every sprint ships to automated staging previews in your own GitHub organization with zero vendor lock-in.' },
    ],
    faqs: [
      { q: 'How quickly can we kick off a custom web project?', a: 'After a 20-minute architecture call, we deliver a scoped milestone roadmap within 48 hours and can start Sprint 1 the following week.' },
      { q: 'Do we keep full IP and Git repository ownership?', a: 'Yes—100% of code, cloud infrastructure, and intellectual property belongs to your company from day one.' },
    ],
  },
  'en-erp': {
    path: '/en/custom-erp-software',
    slug: 'en-erp',
    watermark: 'CUSTOM ERP',
    badge: 'Zero Per-Seat Licensing • Cloud ERP • Spreadsheet Migration',
    h1: 'Custom ERP & Internal Operations Software',
    subtitle:
      'Replace fragmented spreadsheets and rigid per-seat ERP suites with a tailored cloud platform built around your exact operations, permissions, and reporting.',
    defaultService: 'Custom ERP & Internal Operations',
    guideHref: '/en/insights/custom-erp-vs-off-the-shelf-saas',
    guideLabel: 'Read: Custom ERP vs. Off-the-Shelf SaaS TCO',
    caseHref: '/en/case-studies/corporate-erp',
    caseLabel: 'Case Study: Corporate Workforce ERP',
    capabilities: [
      { title: 'Workforce, Departments & RBAC Governance', desc: 'Granular role-based access control, approval hierarchies, and real-time auditability across teams and locations.' },
      { title: 'Inventory, Finance & Executive KPIs', desc: 'Unified operational dashboards replacing error-prone Excel exports with live metrics.' },
      { title: 'Automated Spreadsheet ETL Migration', desc: 'We clean, validate, and import your legacy spreadsheet records so your team switches cleanly with zero data loss.' },
      { title: 'Zero Per-User License Tax', desc: 'Onboard 50 or 500 team members without multiplying monthly SaaS seat fees.' },
    ],
    faqs: [
      { q: 'Can you migrate our existing spreadsheets without stopping operations?', a: 'Yes. We run automated ETL imports and parallel verification alongside your current workflow before switching over.' },
      { q: 'Can the ERP integrate with accounting, CRM, or AI reporting?', a: 'Yes. Because you own the backend and APIs, integrating external banking, billing, CRM, or AI summary tools is straightforward.' },
    ],
  },
  'en-ai': {
    path: '/en/ai-agents-and-automation',
    slug: 'en-ai',
    watermark: 'AI AGENTS',
    badge: 'Applied AI • Tool-Calling Agents • Private RAG • Workflow Automation',
    h1: 'Enterprise AI Agents, RAG & Workflow Automation',
    subtitle:
      'Move past toy chatbots. We engineer production AI agents connected safely to your internal documents, databases, CRM, and ERP with guardrails and measurable ROI.',
    defaultService: 'AI Agents & Workflow Automation',
    guideHref: '/en/insights/why-hire-a-nearshore-software-team-in-brazil',
    guideLabel: 'Why Nearshore AI Engineering in Brazil',
    caseHref: '/en/case-studies/pacex-ai',
    caseLabel: 'Case Study: PaceX Predictive AI App',
    capabilities: [
      { title: 'Private RAG Knowledge Engines', desc: 'Let teams query SOPs, contracts, product catalogs, and internal databases with grounded citations and strict role permissions.' },
      { title: 'Autonomous Lead Triage & Support Agents', desc: '24/7 natural-language qualification connected to your calendar, CRM, and product database with seamless human handoff.' },
      { title: 'Document Extraction & Back-Office Automation', desc: 'Parse invoices, briefs, and PDFs into structured database records with human-in-the-loop review queues.' },
      { title: 'Model-Agnostic & Cost-Controlled', desc: 'We architect across Gemini, OpenAI, and Claude with token monitoring, evals, and strict privacy boundaries.' },
    ],
    faqs: [
      { q: 'Is our company data used to train public AI models?', a: 'No. We deploy via enterprise API tiers with zero-training data policies and private retrieval pipelines.' },
      { q: 'Which LLM providers do you support?', a: 'We are model-agnostic across Google Gemini, OpenAI, and Anthropic Claude—selecting the fastest and most cost-effective model per workflow.' },
    ],
  },
  'en-lp': {
    path: '/en/high-conversion-landing-pages',
    slug: 'en-lp',
    watermark: 'LANDING PAGES',
    badge: '98–100 Lighthouse • Sub-Second Edge Delivery • Technical SEO & GEO',
    h1: 'High-Conversion B2B & SaaS Landing Pages',
    subtitle:
      'Bespoke, statically pre-rendered React & Tailwind landing pages built to maximize Google/LinkedIn Ads ROAS and rank in both traditional search and AI engines.',
    defaultService: 'High-Conversion Landing Page',
    guideHref: '/en/insights/custom-software-development-cost-guide',
    guideLabel: 'View 2026 USD Cost Guide',
    caseHref: '/en/case-studies/thaissa-simitan',
    caseLabel: 'Case Study: 100/100 SEO Landing Page',
    capabilities: [
      { title: 'Sub-Second Mobile Core Web Vitals', desc: 'Static Edge delivery eliminates heavy WordPress/Elementor bloat so paid ad clicks convert instead of bouncing.' },
      { title: 'Technical SEO & GEO Built-In', desc: 'Semantic HTML5, JSON-LD Schema.org graphs, Open Graph tags, and clean crawlability for Google, Bing, and ChatGPT Search.' },
      { title: 'Interactive Lead Qualification', desc: 'Custom ROI calculators, quote configurators, and CRM/GA4 conversion tracking out of the box.' },
      { title: '1–2 Week Turnaround', desc: 'Rapid design-to-production delivery directly from senior engineers.' },
    ],
    faqs: [
      { q: 'Why custom static React/HTML over Webflow or WordPress?', a: 'Custom pre-rendered code achieves 98–100 Lighthouse scores, zero plugin vulnerabilities, complete tracking control, and zero recurring platform lock-in.' },
      { q: 'Do you configure GA4 and conversion tracking?', a: 'Yes. Every page ships with clean UTM attribution, GA4 event tracking, and form/call-booking conversion analytics.' },
    ],
  },
};

export const EnServicePage = ({ serviceKey }) => {
  const data = EN_SERVICE_CONTENT[serviceKey];
  const [openFaq, setOpenFaq] = useState(0);

  if (!data) return null;

  return (
    <div className="relative min-h-screen text-[#1E293B] antialiased selection:bg-[#1E293B] selection:text-white">
      <main className="relative z-10 pt-28 sm:pt-36 md:pt-40">
        <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 pb-16">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-widest text-slate-500 flex items-center gap-2">
            <a href="/en" className="hover:text-slate-900">Home</a>
            <span>/</span>
            <span className="text-slate-800 font-semibold">{data.h1}</span>
          </nav>

          <span className="inline-flex items-center px-4 py-2 rounded-full border border-slate-300/80 bg-white/80 text-xs font-semibold uppercase tracking-widest text-slate-800 mb-5">
            {data.badge}
          </span>

          <h1 className="font-['Space_Grotesk'] text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.06] max-w-5xl">
            {data.h1}
          </h1>

          <p className="mt-6 text-base sm:text-xl text-slate-700 max-w-3xl leading-relaxed font-light">
            {data.subtitle}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="#briefing"
              className="px-8 py-4 bg-[#1E293B] text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-full hover:bg-black transition-all shadow-xl text-center"
            >
              Request Custom Proposal
            </a>
            <a
              href={data.caseHref}
              className="px-8 py-4 border border-slate-400 text-slate-900 font-bold text-xs sm:text-sm uppercase tracking-wider rounded-full hover:border-slate-900 transition-all text-center bg-white/60"
            >
              {data.caseLabel}
            </a>
          </div>
        </section>

        <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.capabilities.map((cap) => (
              <article key={cap.title} className="rounded-3xl bg-white/90 border border-slate-200 p-7 sm:p-9 shadow-sm">
                <div className="flex items-start gap-3">
                  <CheckCircle2 size={22} className="text-emerald-600 shrink-0 mt-1" />
                  <div>
                    <h2 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-bold mb-2">{cap.title}</h2>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">{cap.desc}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-6 text-sm font-bold">
            <a href={data.guideHref} className="inline-flex items-center gap-2 underline underline-offset-4">
              <span>{data.guideLabel}</span>
              <ArrowRight size={15} />
            </a>
            {serviceKey === 'en-web' && (
              <a
                href="/en/insights/why-hire-a-nearshore-software-team-in-brazil"
                className="inline-flex items-center gap-2 text-slate-700 hover:text-black underline underline-offset-4"
              >
                <span>Why Hire a Nearshore Software Team in Brazil</span>
                <ArrowRight size={15} />
              </a>
            )}
            <a href="/en/case-studies" className="inline-flex items-center gap-2 text-slate-600 hover:text-black underline underline-offset-4">
              <span>Browse All Case Studies</span>
            </a>
          </div>
        </section>

        <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-10">
          <h2 className="font-['Space_Grotesk'] text-2xl sm:text-4xl font-black mb-8">Frequently Asked Questions</h2>
          <div className="space-y-3 max-w-4xl">
            {data.faqs.map((item, idx) => (
              <div key={item.q} className="rounded-2xl bg-white/85 border border-slate-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown size={18} className={`shrink-0 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && <p className="px-6 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed">{item.a}</p>}
              </div>
            ))}
          </div>
        </section>

        <LeadBriefingSection locale="en" defaultService={data.defaultService} />
        <Footer locale="en" currentPath={data.path} />
      </main>
    </div>
  );
};
