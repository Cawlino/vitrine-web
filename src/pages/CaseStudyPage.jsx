import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { Background2D } from '../components/Background2D';
import { SatelliteHeader } from '../components/satellite/SatelliteHeader';
import { MobileWhatsAppFab } from '../components/satellite/MobileWhatsAppFab';
import { LeadBriefingSection } from '../components/LeadBriefingSection';
import { Footer } from '../components/Footer';
import { caseStudies, getCaseBySlug } from '../data/casesData';

export const CaseStudyPage = ({ slug, locale = 'pt' }) => {
  const isEn = locale === 'en';
  const project = getCaseBySlug(slug, locale);

  if (!project) return null;

  const content = isEn ? project.en : project.pt;
  const currentPath = isEn ? `/en/case-studies/${project.enSlug}` : `/cases/${project.ptSlug}`;
  const hubPath = isEn ? '/en/case-studies' : '/cases';
  const otherCases = caseStudies.filter((c) => c.id !== project.id).slice(0, 3);

  return (
    <div className="relative min-h-screen text-[#1E293B] antialiased selection:bg-[#1E293B] selection:text-white">
      <SatelliteHeader currentSlug={isEn ? 'en-cases' : 'cases'} currentPath={currentPath} locale={locale} />
      <Background2D watermarkText={content.title.toUpperCase()} />

      <main className="relative z-10 pt-28 sm:pt-36 md:pt-40">
        <article className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 pb-16">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-widest text-slate-500 flex flex-wrap items-center gap-2">
            <a href={isEn ? '/en' : '/'} className="hover:text-slate-900">{isEn ? 'Home' : 'Início'}</a>
            <span>/</span>
            <a href={hubPath} className="hover:text-slate-900">{isEn ? 'Case Studies' : 'Cases'}</a>
            <span>/</span>
            <span className="text-slate-800 font-semibold">{content.title}</span>
          </nav>

          <a href={hubPath} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-600 hover:text-black mb-6">
            <ArrowLeft size={14} />
            <span>{isEn ? 'All Case Studies' : 'Todos os Cases'}</span>
          </a>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-700 mb-3">
                {content.category}
              </span>
              <h1 className="font-['Space_Grotesk'] text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.06]">
                {content.title}: {content.headline}
              </h1>
              <p className="mt-5 text-base sm:text-xl text-slate-700 leading-relaxed font-light">
                {content.summary}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1E293B] text-white font-bold text-xs uppercase tracking-wider hover:bg-black transition-all shadow-lg"
                  >
                    <span>{isEn ? 'Visit Live Project' : 'Visitar Projeto no Ar'}</span>
                    <ExternalLink size={15} />
                  </a>
                )}
                <a
                  href={content.relatedServiceHref}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-slate-400 text-[#1E293B] font-bold text-xs uppercase tracking-wider hover:border-slate-900 bg-white/70"
                >
                  <span>{content.relatedServiceLabel}</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
              {content.metrics.map((m) => (
                <div key={m.label} className="rounded-2xl bg-white/85 border border-slate-200 p-5">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-slate-500">{m.label}</div>
                  <div className="font-['Space_Grotesk'] text-xl font-black mt-1">{m.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-xl">
            <img
              src={project.desktopImage || project.image}
              alt={`${content.title} — ${content.headline}`}
              className="w-full max-h-[680px] object-cover"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 rounded-3xl bg-white/90 border border-slate-200 p-7 sm:p-9">
              <h2 className="font-['Space_Grotesk'] text-2xl font-bold mb-3">
                {isEn ? 'The Challenge' : 'O Desafio'}
              </h2>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">{content.challenge}</p>
            </div>
            <div className="lg:col-span-6 rounded-3xl bg-white/90 border border-slate-200 p-7 sm:p-9">
              <h2 className="font-['Space_Grotesk'] text-2xl font-bold mb-3">
                {isEn ? 'Architecture & Solution' : 'Arquitetura e Solução'}
              </h2>
              <p className="text-slate-700 leading-relaxed text-sm sm:text-base">{content.solution}</p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 rounded-3xl bg-white/90 border border-slate-200 p-7 sm:p-9">
              <h2 className="font-['Space_Grotesk'] text-2xl font-bold mb-4">
                {isEn ? 'Key Outcomes' : 'Principais Resultados'}
              </h2>
              <ul className="space-y-3">
                {content.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                    <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5 rounded-3xl bg-white/90 border border-slate-200 p-7 sm:p-9">
              <h2 className="font-['Space_Grotesk'] text-2xl font-bold mb-4">
                {isEn ? 'Technology Stack' : 'Tecnologias Utilizadas'}
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800">
                    {tech}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-xs text-slate-500">
                <strong>{isEn ? 'Client:' : 'Cliente:'}</strong> {content.client}
              </p>
            </div>
          </div>

          {/* Related Cases */}
          <div className="mt-16">
            <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-black mb-6">
              {isEn ? 'More Case Studies' : 'Outros Projetos Entregues'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherCases.map((other) => {
                const oc = isEn ? other.en : other.pt;
                const href = isEn ? `/en/case-studies/${other.enSlug}` : `/cases/${other.ptSlug}`;
                return (
                  <a key={other.id} href={href} className="rounded-2xl bg-white/85 border border-slate-200 p-5 hover:border-slate-900 transition-colors block">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-blue-700">{oc.category}</span>
                    <h3 className="font-['Space_Grotesk'] text-xl font-bold mt-1.5">{oc.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-2">{oc.summary}</p>
                  </a>
                );
              })}
            </div>
          </div>
        </article>

        <LeadBriefingSection locale={locale} />
        <Footer locale={locale} currentPath={currentPath} />
      </main>

      {!isEn && (
        <MobileWhatsAppFab
          serviceMessage={encodeURIComponent(`Olá! Vi o case ${content.title} da Vitrine Web e quero um projeto semelhante.`)}
        />
      )}
    </div>
  );
};
