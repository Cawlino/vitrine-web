import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, ExternalLink } from 'lucide-react';
import { Background2D } from '../components/Background2D';
import { SatelliteHeader } from '../components/satellite/SatelliteHeader';
import { MobileWhatsAppFab } from '../components/satellite/MobileWhatsAppFab';
import { LeadBriefingSection } from '../components/LeadBriefingSection';
import { Footer } from '../components/Footer';
import { getVerticalBySlug } from '../data/verticalsData';
import { getCaseBySlug } from '../data/casesData';

export const VerticalLandingTemplate = ({ slug }) => {
  const vertical = getVerticalBySlug(slug);
  const [openFaq, setOpenFaq] = useState(0);

  if (!vertical) return null;

  const proofCases = vertical.proofCaseSlugs
    .map((caseSlug) => getCaseBySlug(caseSlug, 'pt'))
    .filter(Boolean);

  const waHref = `https://wa.me/554488680905?text=${encodeURIComponent(vertical.whatsappMessage)}`;

  return (
    <div className="relative min-h-screen text-[#1E293B] antialiased selection:bg-[#1E293B] selection:text-white">
      <SatelliteHeader currentSlug="criacao-de-landing-page" currentPath={vertical.path} locale="pt" />
      <Background2D watermarkText={vertical.watermark} />

      <main className="relative z-10 pt-28 sm:pt-36 md:pt-40">
        <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 pb-16">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-widest text-slate-500 flex flex-wrap items-center gap-2">
            <a href="/" className="hover:text-slate-900">Início</a>
            <span>/</span>
            <a href="/criacao-de-landing-page" className="hover:text-slate-900">Sites e Landing Pages</a>
            <span>/</span>
            <span className="text-slate-800 font-semibold">{vertical.h1Line1}</span>
          </nav>

          <span className="inline-flex items-center px-4 py-2 rounded-full border border-slate-300/80 bg-white/80 text-xs font-semibold uppercase tracking-widest text-slate-800 mb-5">
            {vertical.badge}
          </span>

          <h1 className="font-['Space_Grotesk'] text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.06] max-w-5xl">
            {vertical.h1Line1}{' '}
            <span className="underline decoration-blue-500/40 decoration-4">{vertical.h1Highlight}</span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-slate-700 max-w-3xl leading-relaxed font-light">
            {vertical.subtitle}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#1E293B] text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-full hover:bg-black transition-all shadow-xl text-center"
            >
              Solicitar Orçamento no WhatsApp
            </a>
            <a
              href="/blog/quanto-custa-uma-landing-page-profissional"
              className="px-8 py-4 border border-slate-400 text-slate-900 font-bold text-xs sm:text-sm uppercase tracking-wider rounded-full hover:border-slate-900 transition-all text-center bg-white/60"
            >
              Ver Guia de Investimento e Prazos
            </a>
          </div>
        </section>

        {/* Pain points */}
        <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-12">
          <h2 className="font-['Space_Grotesk'] text-2xl sm:text-4xl font-black mb-8">
            Gargalos que resolvemos neste segmento
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {vertical.painPoints.map((point) => (
              <article key={point.title} className="rounded-3xl bg-white/85 border border-slate-200 p-7 shadow-sm">
                <h3 className="font-['Space_Grotesk'] text-xl font-bold mb-3">{point.title}</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{point.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Deliverables */}
        <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-10">
          <div className="rounded-3xl bg-white/90 border border-slate-200 p-7 sm:p-10">
            <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-black mb-6">
              O que entregamos sob medida
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {vertical.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                  <CheckCircle2 size={20} className="text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Proof cases */}
        {proofCases.length > 0 && (
          <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-12">
            <h2 className="font-['Space_Grotesk'] text-2xl sm:text-4xl font-black mb-8">
              Projetos reais entregues pela Vitrine Web
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {proofCases.map((c) => (
                <article key={c.id} className="rounded-3xl bg-white/90 border border-slate-200 overflow-hidden shadow-sm flex flex-col">
                  <img
                    src={c.desktopImage || c.image}
                    alt={`${c.pt.title} — ${c.pt.headline}`}
                    className="w-full aspect-video object-cover border-b border-slate-200"
                    loading="lazy"
                  />
                  <div className="p-7 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-blue-700">{c.pt.category}</span>
                      <h3 className="font-['Space_Grotesk'] text-2xl font-bold mt-2">{c.pt.title}</h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{c.pt.summary}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <a href={`/cases/${c.ptSlug}`} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E293B] underline underline-offset-4">
                        <span>Ver estudo de caso</span>
                        <ArrowRight size={15} />
                      </a>
                      {c.liveUrl && (
                        <a href={c.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-black">
                          <span>Abrir site no ar</span>
                          <ExternalLink size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-10">
          <h2 className="font-['Space_Grotesk'] text-2xl sm:text-4xl font-black mb-8">Dúvidas Frequentes</h2>
          <div className="space-y-3 max-w-4xl">
            {vertical.faqs.map((item, idx) => (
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

        <LeadBriefingSection locale="pt" defaultService="Site para Empresa / Landing Page" />
        <Footer locale="pt" currentPath={vertical.path} />
      </main>

      <MobileWhatsAppFab serviceMessage={encodeURIComponent(vertical.whatsappMessage)} />
    </div>
  );
};
