import React from 'react';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock, MessageCircle, User } from 'lucide-react';
import { MobileWhatsAppFab } from '../components/satellite/MobileWhatsAppFab';
import { LeadBriefingSection } from '../components/LeadBriefingSection';
import { Footer } from '../components/Footer';
import { blogPosts, getBlogPostBySlug } from '../data/blogPostsData';

export const BlogPostPage = ({ slug, locale = 'pt' }) => {
  const isEn = locale === 'en';
  const post = getBlogPostBySlug(slug, locale);

  if (!post) return null;

  const hubPath = isEn ? '/en/insights' : '/blog';
  const relatedPosts = blogPosts.filter((p) => p.locale === locale && p.slug !== slug).slice(0, 3);
  const bookingUrl = import.meta.env.VITE_BOOKING_URL || '#briefing';
  const whatsappHref = `https://wa.me/554488680905?text=${encodeURIComponent(
    `Olá! Vi a tabela de preços no artigo "${post.title}" e quero saber em qual faixa meu projeto entra.`
  )}`;

  return (
    <div className="relative min-h-screen text-[#1E293B] antialiased selection:bg-[#1E293B] selection:text-white">
      <main className="relative z-10 pt-28 sm:pt-36 md:pt-40">
        <article className="max-w-5xl mx-auto px-4 sm:px-8 pb-12">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-widest text-slate-500 flex flex-wrap items-center gap-2">
            <a href={isEn ? '/en' : '/'} className="hover:text-slate-900">{isEn ? 'Home' : 'Início'}</a>
            <span>/</span>
            <a href={hubPath} className="hover:text-slate-900">{isEn ? 'Insights' : 'Blog'}</a>
            <span>/</span>
            <span className="text-slate-800 font-semibold">{post.category}</span>
          </nav>

          <a href={hubPath} className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-600 hover:text-black mb-6">
            <ArrowLeft size={14} />
            <span>{isEn ? 'Back to Insights' : 'Voltar para todos os Guias'}</span>
          </a>

          <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-blue-700 mb-3">
            <span>{post.category}</span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
              <Clock size={13} />
              {post.readingTime}
            </span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
              <User size={13} />
              {post.author}
            </span>
          </div>

          <h1 className="font-['Space_Grotesk'] text-3xl sm:text-5xl font-black tracking-tight leading-[1.1]">
            {post.title}
          </h1>

          <p className="mt-5 text-base sm:text-xl text-slate-700 leading-relaxed font-light">
            {post.excerpt}
          </p>

          {/* Table of Contents */}
          <aside className="mt-8 rounded-2xl bg-white/85 border border-slate-200 p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">
              {isEn ? 'In this guide' : 'Neste guia'}
            </p>
            <ul className="space-y-2 text-sm font-medium text-slate-700">
              {post.sections.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`} className="hover:text-black underline decoration-slate-300 underline-offset-4">
                    {sec.heading}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          {/* Comparison / Benchmark Table */}
          {post.table && (
            <div className="mt-10 rounded-3xl bg-white/95 border border-slate-200 p-6 sm:p-8 shadow-sm overflow-x-auto">
              <h2 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-bold mb-4">{post.table.caption}</h2>
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b-2 border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                    {post.table.headers.map((h) => (
                      <th key={h} className="py-3 pr-4 font-bold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {post.table.rows.map((row, idx) => (
                    <tr key={idx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className={`py-3.5 pr-4 ${cIdx === 0 ? 'font-bold text-slate-900' : 'text-slate-700'}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Contextual mid-article CTA */}
          {post.table && (
            <div className="mt-6 rounded-3xl bg-[#0F172A] text-white p-6 sm:p-8 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-lg">
              <div className="max-w-xl">
                <p className="text-[11px] font-bold uppercase tracking-widest text-blue-300">
                  {isEn ? 'Next Step • Direct Engineering Estimate' : 'Próximo Passo • Diagnóstico Rápido'}
                </p>
                <p className="font-['Space_Grotesk'] text-lg sm:text-xl font-bold mt-1.5 leading-snug">
                  {isEn
                    ? 'Want a realistic milestone estimate for your roadmap?'
                    : 'Quer saber exatamente em qual faixa o seu projeto entra? Fale 10 minutos com os engenheiros fundadores.'}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                {isEn ? (
                  <>
                    <a
                      href={bookingUrl}
                      target={bookingUrl.startsWith('http') ? '_blank' : undefined}
                      rel={bookingUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                      data-track="schedule_call"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-[#0F172A] font-bold text-xs uppercase tracking-wider hover:bg-slate-100 transition-colors"
                    >
                      <Calendar size={15} />
                      <span>Book a 20-Min Architecture Call</span>
                    </a>
                    <a
                      href="#briefing"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-white/30 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-colors"
                    >
                      <span>Request Proposal</span>
                    </a>
                  </>
                ) : (
                  <>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-emerald-500 text-slate-950 font-bold text-xs uppercase tracking-wider hover:bg-emerald-400 transition-colors"
                    >
                      <MessageCircle size={15} />
                      <span>Orçamento no WhatsApp</span>
                    </a>
                    <a
                      href="#briefing"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-white/30 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-colors"
                    >
                      <span>Preencher Briefing</span>
                    </a>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Sections */}
          <div className="mt-10 space-y-10">
            {post.sections.map((sec) => (
              <section key={sec.id} id={sec.id} className="rounded-3xl bg-white/90 border border-slate-200 p-7 sm:p-9">
                <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold mb-4">{sec.heading}</h2>
                {sec.paragraphs &&
                  sec.paragraphs.map((p, idx) => (
                    <p key={idx} className="text-slate-700 leading-relaxed text-sm sm:text-base mb-4 last:mb-0">
                      {p}
                    </p>
                  ))}
                {sec.bullets && (
                  <ul className="space-y-3 mt-4">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                        <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* FAQ Block */}
          {post.faqs && post.faqs.length > 0 && (
            <section className="mt-10 rounded-3xl bg-white/90 border border-slate-200 p-7 sm:p-9">
              <h2 className="font-['Space_Grotesk'] text-2xl font-bold mb-5">
                {isEn ? 'Frequently Asked Questions' : 'Perguntas Frequentes'}
              </h2>
              <div className="space-y-5">
                {post.faqs.map((faq) => (
                  <div key={faq.q}>
                    <h3 className="font-bold text-base text-slate-900">{faq.q}</h3>
                    <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Author & Service Link Box */}
          <div className="mt-10 rounded-3xl bg-slate-900 text-white p-7 sm:p-9 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-300">
                {isEn ? 'Written by the Founding Engineers' : 'Escrito pelos Engenheiros Fundadores'}
              </p>
              <p className="mt-2 font-['Space_Grotesk'] text-lg font-bold">{post.author}</p>
              <p className="text-sm text-slate-300 mt-1">
                {isEn
                  ? 'Full-Stack Software Engineers & Technical Architects at Vitrine Web (Brazil • UTC-3).'
                  : 'Engenheiros de Software Full-Stack na Vitrine Web — React, TypeScript, Node.js, ERPs e IA.'}
              </p>
            </div>
            <a
              href={post.relatedServiceHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#0F172A] font-bold text-xs uppercase tracking-wider hover:bg-slate-100 shrink-0"
            >
              <span>{post.relatedServiceLabel}</span>
              <ArrowRight size={15} />
            </a>
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div className="mt-14">
              <h2 className="font-['Space_Grotesk'] text-2xl font-black mb-5">
                {isEn ? 'More Engineering Guides' : 'Continue Lendo'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedPosts.map((rp) => (
                  <a key={rp.path} href={rp.path} className="rounded-2xl bg-white/85 border border-slate-200 p-5 hover:border-slate-900 transition-colors block">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700">{rp.category}</span>
                    <h3 className="font-['Space_Grotesk'] text-base font-bold mt-2 leading-snug">{rp.title}</h3>
                  </a>
                ))}
              </div>
            </div>
          )}
        </article>

        <LeadBriefingSection locale={locale} />
        <Footer locale={locale} currentPath={post.path} />
      </main>

      {!isEn && (
        <MobileWhatsAppFab
          serviceMessage={encodeURIComponent(`Olá! Li o artigo "${post.title}" na Vitrine Web e gostaria de um diagnóstico.`)}
        />
      )}
    </div>
  );
};
