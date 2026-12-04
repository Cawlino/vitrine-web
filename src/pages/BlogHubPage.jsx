import React from 'react';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { Background2D } from '../components/Background2D';
import { SatelliteHeader } from '../components/satellite/SatelliteHeader';
import { MobileWhatsAppFab } from '../components/satellite/MobileWhatsAppFab';
import { LeadBriefingSection } from '../components/LeadBriefingSection';
import { Footer } from '../components/Footer';
import { blogPosts } from '../data/blogPostsData';

export const BlogHubPage = ({ locale = 'pt' }) => {
  const isEn = locale === 'en';
  const currentPath = isEn ? '/en/insights' : '/blog';
  const posts = blogPosts.filter((p) => p.locale === locale);

  return (
    <div className="relative min-h-screen text-[#1E293B] antialiased selection:bg-[#1E293B] selection:text-white">
      <SatelliteHeader currentSlug={isEn ? 'en-insights' : 'blog'} currentPath={currentPath} locale={locale} />
      <Background2D watermarkText={isEn ? 'INSIGHTS' : 'GUIAS & BLOG'} />

      <main className="relative z-10 pt-28 sm:pt-36 md:pt-40">
        <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 pb-12">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-widest text-slate-500 flex items-center gap-2">
            <a href={isEn ? '/en' : '/'} className="hover:text-slate-900">{isEn ? 'Home' : 'Início'}</a>
            <span>/</span>
            <span className="text-slate-800 font-semibold">{isEn ? 'Insights' : 'Blog & Guias'}</span>
          </nav>

          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-300/80 bg-white/80 text-xs font-semibold uppercase tracking-widest text-slate-800 mb-5">
            <BookOpen size={14} className="text-blue-600" />
            <span>{isEn ? 'Engineering Benchmarks & Pricing Guides' : 'Guias Técnicos, Preços & ROI'}</span>
          </span>

          <h1 className="font-['Space_Grotesk'] text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.06] max-w-5xl">
            {isEn
              ? 'Software Architecture, Nearshore Brazil & Real Budget Guides'
              : 'Guias Práticos de Sites, Sistemas Web, ERPs e IA para Empresas'}
          </h1>
          <p className="mt-5 text-base sm:text-xl text-slate-700 max-w-3xl font-light leading-relaxed">
            {isEn
              ? 'Transparent USD cost ranges, TCO comparisons, and practical engineering advice written directly by our founding full-stack engineers.'
              : 'Faixas reais de investimento em R$, comparativos técnicos e orientações diretas dos engenheiros da Vitrine Web para tomar decisões seguras.'}
          </p>
        </section>

        <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post) => (
              <article key={post.path} className="rounded-3xl bg-white/90 border border-slate-200 p-7 sm:p-9 shadow-sm hover:shadow-xl transition-shadow flex flex-col justify-between gap-5">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-blue-700">
                    <span>{post.category}</span>
                    <span className="text-slate-300">•</span>
                    <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
                      <Clock size={13} />
                      {post.readingTime}
                    </span>
                  </div>
                  <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold mt-3 leading-snug">
                    <a href={post.path} className="hover:underline">{post.title}</a>
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{post.excerpt}</p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-xs text-slate-500">{post.author}</span>
                  <a href={post.path} className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1E293B] hover:opacity-70">
                    <span>{isEn ? 'Read Guide' : 'Ler Guia Completo'}</span>
                    <ArrowRight size={14} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <LeadBriefingSection locale={locale} />
        <Footer locale={locale} currentPath={currentPath} />
      </main>

      {!isEn && <MobileWhatsAppFab serviceMessage="Ol%C3%A1!%20Li%20um%20guia%20no%20blog%20da%20Vitrine%20Web%20e%20quero%20tirar%20d%C3%BAvidas%20sobre%20meu%20projeto." />}
    </div>
  );
};
