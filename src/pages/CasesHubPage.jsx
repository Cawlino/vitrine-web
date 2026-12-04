import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Background2D } from '../components/Background2D';
import { SatelliteHeader } from '../components/satellite/SatelliteHeader';
import { MobileWhatsAppFab } from '../components/satellite/MobileWhatsAppFab';
import { LeadBriefingSection } from '../components/LeadBriefingSection';
import { Footer } from '../components/Footer';
import { caseStudies } from '../data/casesData';

export const CasesHubPage = ({ locale = 'pt' }) => {
  const isEn = locale === 'en';
  const currentPath = isEn ? '/en/case-studies' : '/cases';

  return (
    <div className="relative min-h-screen text-[#1E293B] antialiased selection:bg-[#1E293B] selection:text-white">
      <SatelliteHeader currentSlug={isEn ? 'en-cases' : 'cases'} currentPath={currentPath} locale={locale} />
      <Background2D watermarkText={isEn ? 'CASE STUDIES' : 'PORTFÓLIO'} />

      <main className="relative z-10 pt-28 sm:pt-36 md:pt-40">
        <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 pb-12">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-widest text-slate-500 flex items-center gap-2">
            <a href={isEn ? '/en' : '/'} className="hover:text-slate-900">{isEn ? 'Home' : 'Início'}</a>
            <span>/</span>
            <span className="text-slate-800 font-semibold">{isEn ? 'Case Studies' : 'Cases'}</span>
          </nav>

          <h1 className="font-['Space_Grotesk'] text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.06] max-w-5xl">
            {isEn ? 'Production Systems, AI Apps & High-Conversion Sites' : 'Cases Reais em Produção: IA, ERPs e Sites de Alta Conversão'}
          </h1>
          <p className="mt-5 text-base sm:text-xl text-slate-700 max-w-3xl font-light leading-relaxed">
            {isEn
              ? 'Real products shipped by our founding engineers—spanning predictive AI coaching, bespoke cloud ERPs, gamified SaaS, and 100/100 SEO landing pages.'
              : 'Conheça a arquitetura, os desafios resolvidos e os resultados reais dos projetos desenvolvidos pela equipe de engenharia da Vitrine Web.'}
          </p>
        </section>

        <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((c) => {
              const content = isEn ? c.en : c.pt;
              const href = isEn ? `/en/case-studies/${c.enSlug}` : `/cases/${c.ptSlug}`;
              return (
                <article key={c.id} className="rounded-3xl bg-white/90 border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-shadow flex flex-col">
                  <a href={href} className="block overflow-hidden border-b border-slate-200">
                    <img
                      src={c.desktopImage || c.image}
                      alt={`${content.title} — ${content.headline}`}
                      className="w-full aspect-video object-cover hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </a>
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-blue-700">{content.category}</span>
                      <h2 className="font-['Space_Grotesk'] text-2xl font-bold mt-2">
                        <a href={href} className="hover:underline">{content.title}</a>
                      </h2>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{content.summary}</p>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                      <a href={href} className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1E293B] hover:opacity-70">
                        <span>{isEn ? 'Read Case Study' : 'Ler Case Completo'}</span>
                        <ArrowRight size={14} />
                      </a>
                      {c.liveUrl && (
                        <a href={c.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-black">
                          <span>{isEn ? 'Live' : 'No ar'}</span>
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <LeadBriefingSection locale={locale} />
        <Footer locale={locale} currentPath={currentPath} />
      </main>

      {!isEn && <MobileWhatsAppFab serviceMessage="Ol%C3%A1!%20Vi%20os%20cases%20da%20Vitrine%20Web%20e%20gostaria%20de%20um%20or%C3%A7amento." />}
    </div>
  );
};
