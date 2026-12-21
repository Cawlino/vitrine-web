import React from 'react';
import { ArrowRight, Bot, Calendar, CheckCircle2, Clock, Code2, Flame, Globe2, LayoutDashboard, ShieldCheck } from 'lucide-react';
import { LeadBriefingSection } from '../../components/LeadBriefingSection';
import { Footer } from '../../components/Footer';
import { caseStudies } from '../../data/casesData';
import { blogPosts } from '../../data/blogPostsData';

const enServices = [
  {
    icon: Code2,
    title: 'Custom Web Apps & SaaS Engineering',
    href: '/en/custom-web-development',
    desc: 'Production-grade React, TypeScript, Node.js, and PostgreSQL web platforms, customer portals, and MVPs engineered for scale with 100% IP ownership.',
  },
  {
    icon: LayoutDashboard,
    title: 'Custom ERP & Operations Software',
    href: '/en/custom-erp-software',
    desc: 'Eliminate brittle spreadsheets and ballooning per-seat SaaS fees with a cloud ERP tailored to your exact workflows, permissions, and dashboards.',
  },
  {
    icon: Bot,
    title: 'Enterprise AI Agents & Automation',
    href: '/en/ai-agents-and-automation',
    desc: 'Tool-calling AI agents, private RAG document search, and automated triage integrated directly into your CRM, ERP, Slack, or WhatsApp channels.',
  },
  {
    icon: Flame,
    title: 'High-Conversion Landing Pages',
    href: '/en/high-conversion-landing-pages',
    desc: 'Statically pre-rendered React & Tailwind pages built for 98–100 Lighthouse scores, technical SEO/GEO, and maximum paid-search ROI.',
  },
];

export const EnHomePage = () => {
  const enInsights = blogPosts.filter((p) => p.locale === 'en');
  const bookingUrl = import.meta.env.VITE_BOOKING_URL || '#briefing';

  return (
    <div className="relative min-h-screen text-[#1E293B] antialiased selection:bg-[#1E293B] selection:text-white">
      <main className="relative z-10 pt-28 sm:pt-36 md:pt-40">
        {/* Hero */}
        <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 pb-16 sm:pb-24">
          <div className="mb-6">
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-widest px-4 py-2 rounded-full border border-slate-300/80 bg-white/80 text-slate-800 backdrop-blur-md">
              <Globe2 size={15} className="text-blue-600" />
              <span>Nearshore Software Engineering in Brazil • UTC-3 US &amp; EU Overlap</span>
            </span>
          </div>

          <h1 className="font-['Space_Grotesk'] text-4xl sm:text-6xl lg:text-7xl xl:text-[5.5rem] font-black tracking-tight leading-[1.03] text-[#1E293B] max-w-6xl">
            Custom Web Systems, ERPs &amp; AI Agents Engineered in Brazil
          </h1>

          <p className="mt-6 text-base sm:text-xl lg:text-2xl text-slate-600 max-w-3xl font-light leading-relaxed">
            Work directly with senior full-stack founding engineers aligned with US Eastern &amp; European business hours. Ship faster with React, TypeScript, Node.js, and Applied AI—without US onshore overhead.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <a
              href="#briefing"
              className="px-8 py-4 bg-[#1E293B] text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-full hover:bg-black transition-all shadow-xl text-center"
            >
              Request Custom Proposal
            </a>
            <a
              href={bookingUrl}
              target={bookingUrl.startsWith('http') ? '_blank' : undefined}
              rel={bookingUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
              data-track="schedule_call"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-slate-400 text-slate-900 font-bold text-xs sm:text-sm uppercase tracking-wider rounded-full hover:border-slate-900 transition-all bg-white/60"
            >
              <Calendar size={16} />
              <span>Book a 20-Min Architecture Call</span>
            </a>
          </div>

          {/* Trust bar */}
          <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Time Zone Alignment', value: 'UTC-3 (6h+ US EST Overlap)' },
              { label: 'Core Engineering Stack', value: 'React • TS • Node • AI' },
              { label: 'Ownership & Security', value: '100% IP & Source Code' },
              { label: 'Delivery Model', value: 'Direct Founding Engineers' },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-white/85 border border-slate-200 p-5">
                <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500">{item.label}</p>
                <p className="font-['Space_Grotesk'] text-base sm:text-lg font-bold mt-1">{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Services */}
        <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Engineering Capabilities</p>
              <h2 className="font-['Space_Grotesk'] text-3xl sm:text-5xl font-black tracking-tight mt-2">
                What We Build for Global Teams
              </h2>
            </div>
            <a href="/en/insights/custom-software-development-cost-guide" className="inline-flex items-center gap-2 text-sm font-bold underline underline-offset-4">
              <span>View 2026 USD Cost Benchmark</span>
              <ArrowRight size={15} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {enServices.map((svc) => {
              const Icon = svc.icon;
              return (
                <a
                  key={svc.href}
                  href={svc.href}
                  className="group rounded-3xl bg-white/90 border border-slate-200 p-8 shadow-sm hover:border-slate-900 hover:shadow-xl transition-all flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#1E293B] text-white flex items-center justify-center mb-5">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-['Space_Grotesk'] text-2xl font-bold">{svc.title}</h3>
                    <p className="mt-3 text-slate-600 leading-relaxed text-sm sm:text-base">{svc.desc}</p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E293B] group-hover:translate-x-1 transition-transform">
                    <span>Explore Service</span>
                    <ArrowRight size={14} />
                  </span>
                </a>
              );
            })}
          </div>
        </section>

        {/* Why Nearshore Brazil */}
        <section id="why-brazil" className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-14">
          <div className="rounded-3xl bg-white/90 border border-slate-200 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-700">Why Vitrine Web (Brazil Nearshore)</span>
              <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl font-black tracking-tight">
                Senior Engineering Velocity Without Agency Bloat or 12-Hour Time Gaps
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Led directly by co-founders Daniel Barrionuevo and Natanael Balbo, Vitrine Web operates as a high-trust engineering partner for startups and mid-market companies across North America and Europe.
              </p>
              <ul className="space-y-3 text-sm sm:text-base text-slate-700">
                <li className="flex items-start gap-3"><Clock size={18} className="text-blue-600 shrink-0 mt-0.5" /><span><strong>Live Collaboration:</strong> 6+ daily overlapping hours with US East Coast &amp; 4+ hours with UK/Western Europe.</span></li>
                <li className="flex items-start gap-3"><CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" /><span><strong>Zero Junior Bait-and-Switch:</strong> The senior architects on your discovery call write and review your code.</span></li>
                <li className="flex items-start gap-3"><ShieldCheck size={18} className="text-emerald-600 shrink-0 mt-0.5" /><span><strong>Transparent Milestones &amp; Full IP:</strong> Weekly production previews, clean Git commits, and 100% client ownership.</span></li>
              </ul>
              <div className="pt-2">
                <a
                  href="/en/insights/why-hire-a-nearshore-software-team-in-brazil"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#1E293B] underline decoration-slate-400 underline-offset-4 hover:decoration-slate-900 transition-colors"
                >
                  <span>Read our complete Nearshore Software Development in Brazil Guide</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <img src="/daniel.jpg" alt="Daniel Barrionuevo - Co-Founder & Principal Engineer" className="w-full aspect-square object-cover" loading="lazy" />
                <div className="p-3.5 bg-white">
                  <p className="font-bold text-sm">Daniel Barrionuevo</p>
                  <p className="text-xs text-slate-500">Co-Founder • Tech Lead</p>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <img src="/natanael.jpg" alt="Natanael Balbo - Co-Founder & Senior Engineer" className="w-full aspect-square object-cover" loading="lazy" />
                <div className="p-3.5 bg-white">
                  <p className="font-bold text-sm">Natanael Balbo</p>
                  <p className="text-xs text-slate-500">Co-Founder • Full-Stack</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Case Studies */}
        <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Selected Work</p>
              <h2 className="font-['Space_Grotesk'] text-3xl sm:text-5xl font-black tracking-tight mt-2">
                Production Case Studies
              </h2>
            </div>
            <a href="/en/case-studies" className="inline-flex items-center gap-2 text-sm font-bold underline underline-offset-4">
              <span>View all 6 Case Studies</span>
              <ArrowRight size={15} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudies.slice(0, 3).map((c) => (
              <a
                key={c.id}
                href={`/en/case-studies/${c.enSlug}`}
                className="rounded-3xl bg-white/90 border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-shadow flex flex-col"
              >
                <img src={c.desktopImage || c.image} alt={c.en.headline} className="w-full aspect-video object-cover border-b border-slate-200" loading="lazy" />
                <div className="p-6 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700">{c.en.category}</span>
                    <h3 className="font-['Space_Grotesk'] text-xl font-bold mt-1.5">{c.en.title}</h3>
                    <p className="text-sm text-slate-600 mt-2 line-clamp-3">{c.en.summary}</p>
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 pt-2">
                    <span>Read Case Study</span>
                    <ArrowRight size={13} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Global Insights */}
        <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-10">
          <h2 className="font-['Space_Grotesk'] text-2xl sm:text-4xl font-black mb-6">
            Nearshore Engineering &amp; Cost Guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {enInsights.map((post) => (
              <a key={post.path} href={post.path} className="rounded-2xl bg-white/90 border border-slate-200 p-6 hover:border-slate-900 transition-colors block">
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700">{post.category}</span>
                <h3 className="font-['Space_Grotesk'] text-lg font-bold mt-2 leading-snug">{post.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-3">{post.excerpt}</p>
              </a>
            ))}
          </div>
        </section>

        <LeadBriefingSection locale="en" />
        <Footer locale="en" currentPath="/en" />
      </main>
    </div>
  );
};
