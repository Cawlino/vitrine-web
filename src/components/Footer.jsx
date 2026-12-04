import React from 'react';
import { getSwitchLocalePath } from '../seo/routesManifest.js';

export const Footer = ({ onNavigate, locale = 'pt', currentPath = '/' }) => {
  const isEn = locale === 'en';
  const switchPath = getSwitchLocalePath(currentPath);

  return (
    <footer id="contato" className="py-16 sm:py-20 md:py-24 px-4 sm:px-8 md:px-12 lg:px-16 w-full mt-12 sm:mt-16 md:mt-20 border-t border-current border-opacity-10 overflow-hidden relative z-20">
      <div className="max-w-[100rem] mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
        <div className="flex-1 w-full">
          <p className="text-xs sm:text-sm font-bold tracking-widest uppercase mb-4 opacity-50 text-slate-600">
            {isEn ? 'Have a software project in mind?' : 'Tem um projeto em mente?'}
          </p>
          <img
            src="/logo-symbol.png"
            alt="Vitrine Web"
            className="h-10 md:h-16 w-auto object-contain mb-6"
          />
          <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-[9rem] font-black tracking-tighter leading-none mb-8 sm:mb-10 text-[#1E293B]">
            {isEn ? (
              <>
                LET&apos;S
                <br />
                BUILD.
              </>
            ) : (
              <>
                VAMOS
                <br />
                CONVERSAR.
              </>
            )}
          </h2>
          <div className="flex flex-wrap gap-3">
            {isEn ? (
              <>
                <a
                  href="#briefing"
                  className="inline-flex items-center justify-center px-8 py-4 bg-[#1E293B] text-white font-bold uppercase tracking-widest text-xs sm:text-sm rounded-full hover:bg-black transition-colors duration-300 shadow-xl"
                  data-cursor="hover"
                >
                  Request Custom Proposal
                </a>
                <a
                  href="mailto:contact@agenciavitrineweb.com.br"
                  className="inline-flex items-center justify-center px-7 py-4 border border-slate-400 text-[#1E293B] font-bold uppercase tracking-widest text-xs sm:text-sm rounded-full hover:border-slate-900 transition-colors"
                  data-cursor="hover"
                >
                  contact@agenciavitrineweb.com.br
                </a>
              </>
            ) : (
              <>
                <a
                  href="https://wa.me/554488680905"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 sm:px-10 sm:py-5 bg-[#1E293B] text-white font-bold uppercase tracking-widest text-xs sm:text-sm md:text-base rounded-full hover:bg-black transition-colors duration-300 shadow-xl"
                  data-cursor="hover"
                >
                  Chamar no WhatsApp
                </a>
                <a
                  href="mailto:contact@agenciavitrineweb.com.br"
                  className="inline-flex items-center justify-center px-7 py-4 border border-slate-400 text-[#1E293B] font-bold uppercase tracking-widest text-xs sm:text-sm rounded-full hover:border-slate-900 transition-colors"
                  data-cursor="hover"
                >
                  contact@agenciavitrineweb.com.br
                </a>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-col items-start md:items-end gap-10 text-xs sm:text-sm tracking-widest uppercase font-medium w-full md:w-auto text-[#1E293B]">
          <div className="grid grid-cols-2 gap-x-8 sm:gap-x-12 gap-y-5 text-left md:text-right w-full sm:w-auto">
            <div className="relative group flex md:justify-end">
              <div className="hover:opacity-50 transition-opacity flex items-center gap-2 cursor-pointer" data-cursor="hover">
                LinkedIn
              </div>
              <div className="absolute right-0 bottom-full hidden group-hover:block pb-2 z-50">
                <div className="flex flex-col bg-zinc-900/90 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl overflow-hidden whitespace-nowrap min-w-[170px] text-left text-white">
                  <a href="https://www.linkedin.com/company/agencia-vitrine-web/" target="_blank" rel="noopener noreferrer" className="px-6 py-4 hover:bg-white/10 transition-colors border-b border-white/5 font-bold" data-cursor="hover">
                    Vitrine Web
                  </a>
                  <a href="https://www.linkedin.com/in/danielbarrionuevo/" target="_blank" rel="noopener noreferrer" className="px-6 py-4 hover:bg-white/10 transition-colors border-b border-white/5" data-cursor="hover">
                    Daniel
                  </a>
                  <a href="https://www.linkedin.com/in/natanael-figueredo-balbo/" target="_blank" rel="noopener noreferrer" className="px-6 py-4 hover:bg-white/10 transition-colors" data-cursor="hover">
                    Natanael
                  </a>
                </div>
              </div>
            </div>

            <div className="relative group flex md:justify-end">
              <div className="hover:opacity-50 transition-opacity flex items-center gap-2 cursor-pointer" data-cursor="hover">
                Instagram
              </div>
              <div className="absolute right-0 bottom-full hidden group-hover:block pb-2 z-50">
                <div className="flex flex-col bg-zinc-900/90 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl overflow-hidden whitespace-nowrap min-w-[150px] text-left text-white">
                  <a href="https://www.instagram.com/danielbarriogomes/" target="_blank" rel="noopener noreferrer" className="px-6 py-4 hover:bg-white/10 transition-colors border-b border-white/5" data-cursor="hover">
                    Daniel
                  </a>
                  <a href="https://www.instagram.com/natanaelbalbo/" target="_blank" rel="noopener noreferrer" className="px-6 py-4 hover:bg-white/10 transition-colors" data-cursor="hover">
                    Natanael
                  </a>
                </div>
              </div>
            </div>

            <div className="flex md:justify-end">
              <a href={isEn ? '/en/case-studies' : '/cases'} className="hover:opacity-50 transition-opacity uppercase" data-cursor="hover">
                {isEn ? 'Case Studies' : 'Cases'}
              </a>
            </div>

            <div className="flex md:justify-end">
              <a href={isEn ? '/en/insights' : '/blog'} className="hover:opacity-50 transition-opacity uppercase" data-cursor="hover">
                {isEn ? 'Insights' : 'Blog & Guias'}
              </a>
            </div>

            <div className="flex md:justify-end">
              {onNavigate && !isEn ? (
                <button className="hover:opacity-50 transition-opacity uppercase cursor-pointer" data-cursor="hover" onClick={() => onNavigate('home', '#sobre-nos')}>
                  Sobre Nós
                </button>
              ) : (
                <a href={isEn ? '/en#why-brazil' : '/#sobre-nos'} className="hover:opacity-50 transition-opacity uppercase" data-cursor="hover">
                  {isEn ? 'Why Brazil' : 'Sobre Nós'}
                </a>
              )}
            </div>

            <div className="flex md:justify-end">
              <a href={switchPath} data-track="language_switch" className="hover:opacity-50 transition-opacity uppercase font-bold" data-cursor="hover">
                {isEn ? 'Português (BR)' : 'English (Global)'}
              </a>
            </div>
          </div>

          <button
            type="button"
            className="hover:opacity-50 transition-opacity uppercase block cursor-pointer"
            data-cursor="hover"
            onClick={() => {
              if (typeof window !== 'undefined' && window.lenis) {
                window.lenis.scrollTo(0, { duration: 1.5 });
              } else if (typeof window !== 'undefined') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            {isEn ? 'Back to Top ↑' : 'Voltar ao Topo ↑'}
          </button>
        </div>
      </div>

      {/* SEO & Internal Linking Footer Bar */}
      <div className="max-w-[100rem] mx-auto mt-16 pt-8 border-t border-slate-300/60 space-y-4 text-xs text-slate-600 tracking-wide">
        {isEn ? (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-medium text-slate-700">
            <a href="/en/custom-web-development" className="hover:text-black underline decoration-slate-400 underline-offset-4">Custom Web &amp; SaaS</a>
            <span className="opacity-30">•</span>
            <a href="/en/custom-erp-software" className="hover:text-black underline decoration-slate-400 underline-offset-4">Custom ERP Software</a>
            <span className="opacity-30">•</span>
            <a href="/en/ai-agents-and-automation" className="hover:text-black underline decoration-slate-400 underline-offset-4">AI Agents &amp; Automation</a>
            <span className="opacity-30">•</span>
            <a href="/en/high-conversion-landing-pages" className="hover:text-black underline decoration-slate-400 underline-offset-4">High-Conversion Landing Pages</a>
            <span className="opacity-30">•</span>
            <a href="/en/insights/custom-software-development-cost-guide" className="hover:text-black underline decoration-slate-400 underline-offset-4">2026 Cost Guide (USD)</a>
            <span className="opacity-30">•</span>
            <a href="/en/insights/why-hire-a-nearshore-software-team-in-brazil" className="hover:text-black underline decoration-slate-400 underline-offset-4">Nearshore Brazil Guide</a>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-medium text-slate-700">
            <a href="/criacao-de-landing-page" className="hover:text-black underline decoration-slate-400 underline-offset-4">Sites &amp; Landing Pages</a>
            <span className="opacity-30">•</span>
            <a href="/desenvolvimento-de-sistemas-web" className="hover:text-black underline decoration-slate-400 underline-offset-4">Sistemas Web Sob Medida</a>
            <span className="opacity-30">•</span>
            <a href="/sistema-erp-sob-medida" className="hover:text-black underline decoration-slate-400 underline-offset-4">Sistemas ERP</a>
            <span className="opacity-30">•</span>
            <a href="/automacao-e-agentes-de-ia" className="hover:text-black underline decoration-slate-400 underline-offset-4">Automação &amp; Agentes de IA</a>
            <span className="opacity-30">•</span>
            <a href="/sites-para-clinicas-e-medicos" className="hover:text-black underline decoration-slate-400 underline-offset-4">Sites para Clínicas</a>
            <span className="opacity-30">•</span>
            <a href="/sites-para-marcenarias-e-arquitetura" className="hover:text-black underline decoration-slate-400 underline-offset-4">Sites para Marcenarias</a>
            <span className="opacity-30">•</span>
            <a href="/sites-para-advogados-e-escritorios" className="hover:text-black underline decoration-slate-400 underline-offset-4">Sites para Advogados</a>
          </div>
        )}
        <p>
          © 2026 Vitrine Web.{' '}
          {isEn
            ? 'Nearshore Software Engineering, Custom ERPs, AI Agents & High-Conversion Web Architecture from Brazil.'
            : 'Desenvolvimento de Sites para Empresas, Sistemas Web Sob Medida, ERPs Corporativos e Agentes de IA.'}
        </p>
      </div>
    </footer>
  );
};
