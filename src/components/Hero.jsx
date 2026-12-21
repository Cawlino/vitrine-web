import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, MessageCircle } from 'lucide-react';
import { shouldAnimatePageIntro } from '../entries/mountPage.jsx';

export const Hero = () => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonsRef = useRef(null);

  useEffect(() => {
    if (!shouldAnimatePageIntro()) return;
    const tl = gsap.timeline();
    
    tl.fromTo(titleRef.current, 
      { y: 100, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1, ease: "power4.out", delay: 0.2 }
    )
    .fromTo(subtitleRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
      "-=0.7"
    )
    .fromTo(buttonsRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
      "-=0.7"
    );
    return () => tl.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="min-h-screen flex flex-col items-center pt-28 pb-16 sm:pt-32 sm:pb-20 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28 px-4 sm:px-8 md:px-12 lg:px-16 relative overflow-hidden"
    >
      <div className="max-w-[100rem] w-full relative z-10 my-auto flex flex-col justify-center">
        <div className="mb-6 sm:mb-8 md:mb-10">
          <span className="inline-flex items-center text-left text-[11px] sm:text-xs md:text-sm uppercase tracking-wider sm:tracking-widest font-semibold px-4 py-2 rounded-full border border-slate-300/80 bg-white/70 text-slate-800 backdrop-blur-md shadow-xs leading-normal max-w-full">
            Empresa de Sistemas Web • Landing Pages • ERPs Sob Medida
          </span>
        </div>

        <h1 
          ref={titleRef} 
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[5.5rem] 2xl:text-[6.8rem] font-extrabold tracking-tighter leading-[1.05] sm:leading-[1.02] md:leading-none text-[#1E293B]"
        >
          Sites, sistemas e<br className="hidden sm:inline" /> gestão sob medida
        </h1>
        <p 
          ref={subtitleRef} 
          className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl lg:text-2xl max-w-3xl font-light text-slate-600 leading-relaxed"
        >
          Na Vitrine Web, criamos páginas para divulgar serviços e receber contatos, sistemas para processos específicos e soluções de gestão para centralizar a operação.
        </p>
        <div ref={buttonsRef} className="mt-8 sm:mt-10 md:mt-12 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 w-full sm:w-auto">
            <a 
              href="https://wa.me/554488680905?text=Olá,%20tenho%20interesse%20em%20iniciar%20um%20projeto%20com%20a%20Vitrine%20Web!" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="Falar no WhatsApp com a Vitrine Web"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 sm:py-4 bg-[#1E293B] text-white font-semibold rounded-full hover:bg-black hover:scale-105 transition-all text-center shadow-xl text-sm sm:text-base"
            >
              <MessageCircle size={18} className="shrink-0" />
              <span>Falar no WhatsApp</span>
            </a>
            <a 
              href="#projetos" 
              aria-label="Ver projetos desenvolvidos pela Vitrine Web"
              onClick={(e) => {
                e.preventDefault();
                if (window.lenis) {
                  window.lenis.scrollTo('#projetos', { duration: 1.2 });
                } else {
                  const el = document.getElementById('projetos');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="px-8 py-3.5 sm:py-4 border border-slate-400/80 text-slate-900 hover:border-slate-900 font-semibold rounded-full hover:scale-105 transition-all text-center cursor-pointer text-sm sm:text-base bg-white/40 backdrop-blur-xs"
            >
              Ver trabalhos
            </a>
            <a
              href="#briefing"
              onClick={(e) => {
                e.preventDefault();
                if (window.lenis) {
                  window.lenis.scrollTo('#briefing', { duration: 1.2 });
                } else {
                  const el = document.getElementById('briefing');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-sm font-semibold text-slate-700 hover:text-slate-950 underline decoration-slate-400/80 underline-offset-4 transition-colors cursor-pointer sm:ml-2"
            >
              <span>Pedir orçamento por escrito</span>
              <ArrowDown size={15} className="shrink-0" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-[13px] font-medium text-slate-600">
            <span className="whitespace-nowrap">Resposta em até 2h úteis</span>
            <span className="text-slate-300" aria-hidden="true">•</span>
            <span className="whitespace-nowrap">99/100 PageSpeed Mobile</span>
            <span className="hidden sm:inline text-slate-300" aria-hidden="true">•</span>
            <span className="whitespace-nowrap">Código 100% seu</span>
          </div>
        </div>
      </div>
      
      <div className="hidden lg:flex absolute bottom-6 xl:bottom-8 left-1/2 -translate-x-1/2 flex-col items-center opacity-50 pointer-events-none hero-scroll-indicator text-slate-600">
        <span className="text-xs tracking-widest uppercase mb-2">Scroll</span>
        <div className="scroll-line w-[1px] h-10 bg-current origin-top"></div>
      </div>
    </section>
  );
};
