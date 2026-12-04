import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HoverDeformImage } from './HoverDeformImage';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [
  {
    id: 'pacex',
    title: 'PaceX AI',
    category: 'Sistema Web & Inteligência Artificial',
    description: 'Um ecossistema inteligente de alta performance com IA nativa. Desenvolvido para atuar como personal trainer virtual, elevando engajamento e retenção de usuários através de análise preditiva.',
    image: '/pacex-mobile.png',
    features: ['Aplicativo Nativo & Web', 'Treinador com IA Preditiva', 'Métricas de Retenção e Engajamento'],
    liveUrl: 'https://pacexai.com',
  },
  {
    id: 'thaissa-simitan',
    title: 'Thaíssa Simitan',
    category: 'Landing Page de Alta Conversão',
    description: 'Landing page clínica e editorial desenvolvida para psicóloga especialista em TCC e Sexologia Clínica em Londrina. Projetada com SEO técnico 100/100 no Lighthouse, Schema.org local e conversão direta para agendamentos no WhatsApp.',
    image: '/thaissa-simitan.png',
    features: ['SEO 100/100 & Schema.org Local', 'Design Editorial & Dark Mode Sofisticado', 'Agendamento Direto via WhatsApp'],
    liveUrl: 'https://thaissasimitan.com.br',
  },
  {
    id: 'junior-moveis',
    title: 'Júnior Móveis',
    category: 'Landing Page de Alta Conversão',
    description: 'Landing page estratégica para marcenaria sob medida e móveis planejados. Projetada para máxima conversão com simulador de orçamentos interativo, galeria de obras reais e captação direta de leads no WhatsApp.',
    image: '/junior-moveis.png',
    features: ['Landing Page de Alta Conversão', 'Simulador de Orçamentos Interativo', 'Design Neo-brutalista & Obras Reais'],
    liveUrl: 'https://jrmoveissobmedida.com.br',
  },
  {
    id: 'adventista-play',
    title: 'Adventista Play',
    category: 'Plataforma SaaS & Gamificação',
    description: 'Plataforma educacional com gamificação avançada. Inspirado nos maiores líderes SaaS do mundo, maximiza o retorno contínuo dos usuários usando XP, lições modulares e sistema de ofensivas (streaks).',
    images: ['/adventista-mobile.jpg', '/adventista-mobile-2.jpg', '/adventista-mobile-3.jpg'],
    features: ['Sistemas Gamificados Sob Medida', 'Retenção e Recorrência SaaS', 'Lições Diárias Estruturadas'],
    liveUrl: 'https://adventista-play.vercel.app/',
  },
  {
    id: 'dentista-cassiano',
    title: 'Dr. Cassiano',
    category: 'Landing Page de Alta Conversão',
    description: 'Landing page médica de altíssima conversão projetada para autoridade profissional. Captura leads qualificados via WhatsApp através de copywriting persuasivo e comparador visual interativo de resultados.',
    image: '/dentista-cassiano.png',
    features: ['Landing Page de Alta Conversão', 'Estratégia de Lead Capture WhatsApp', 'Credibilidade e UI de Alto Impacto'],
    liveUrl: 'https://dr-cassiano-ortodontia.vercel.app',
  },
  {
    id: 'gestao-colaboradores',
    title: 'Gestão Corporativa',
    category: 'Sistema Web & ERP Sob Medida',
    description: 'Sistema web corporativo completo para gestão de colaboradores, departamentos, permissões e dashboards analíticos. Solução técnica robusta que substitui planilhas com controle de atribuições em lote.',
    image: '/gestao-funcionarios.png',
    features: ['Sistema ERP Sob Medida', 'Dashboard Analítico & Métricas', 'Firebase Auth, Firestore & Permissões'],
  }
];

export const Showcase = ({ onNavigate, returnToProjectId }) => {
  const containerRef = useRef(null);
  const wrapperRef = useRef(null);
  const scrollTweenRef = useRef(null);
  
  const activeIdxRef = useRef(0);
  const prevBtnRef = useRef(null);
  const nextBtnRef = useRef(null);
  const dotsRef = useRef([]);

  const scrollToIdx = (idx) => {
    if (!scrollTweenRef.current || !scrollTweenRef.current.scrollTrigger) return;
    const st = scrollTweenRef.current.scrollTrigger;
    const total = projects.length - 1;
    const targetY = st.start + (idx / total) * (st.end - st.start);
    
    if (window.lenis) {
      window.lenis.scrollTo(targetY, { duration: 1.2 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (activeIdxRef.current < projects.length - 1) {
      scrollToIdx(activeIdxRef.current + 1);
    }
  };

  const handlePrev = () => {
    if (activeIdxRef.current > 0) {
      scrollToIdx(activeIdxRef.current - 1);
    }
  };

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // Desktop - Scroll Horizontal via GSAP
      const sections = gsap.utils.toArray('.project-row');
      
      const scrollTween = gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          snap: {
            snapTo: 1 / (sections.length - 1),
            duration: { min: 0.3, max: 0.8 },
            delay: 0.2,
            ease: "power1.inOut",
            directional: false
          },
          end: () => "+=" + wrapperRef.current.offsetWidth,
          onUpdate: (self) => {
            const newIdx = Math.round(self.progress * (sections.length - 1));
            activeIdxRef.current = newIdx;

            // Sync progress dots
            dotsRef.current.forEach((dot, i) => {
              if (dot) dot.style.opacity = i === newIdx ? '1' : '0.2';
            });
            
            if (prevBtnRef.current) {
              const isStart = self.progress <= 0.05;
              prevBtnRef.current.style.opacity = isStart ? '0' : '1';
              prevBtnRef.current.style.transform = isStart ? 'translateX(-16px)' : 'translateX(0)';
              prevBtnRef.current.style.pointerEvents = isStart ? 'none' : 'auto';
            }
            if (nextBtnRef.current) {
              const isEnd = self.progress >= 0.95;
              nextBtnRef.current.style.opacity = isEnd ? '0' : '1';
              nextBtnRef.current.style.transform = isEnd ? 'translateX(16px)' : 'translateX(0)';
              nextBtnRef.current.style.pointerEvents = isEnd ? 'none' : 'auto';
            }
          }
        }
      });
      
      scrollTweenRef.current = scrollTween;

      // EXACT JUMP FOR DESKTOP
      if (returnToProjectId) {
        const idx = projects.findIndex(p => p.id === returnToProjectId);
        if (idx > 0) {
          // Wait for GSAP to fully calculate bounds
          setTimeout(() => {
            const st = scrollTween.scrollTrigger;
            if (st) {
              const targetY = st.start + (idx / (sections.length - 1)) * (st.end - st.start);
              if (window.lenis) {
                window.lenis.scrollTo(targetY, { immediate: true });
              } else {
                window.scrollTo(0, targetY);
              }
            }
          }, 100);
        }
      }

      sections.forEach((row, index) => {
        const innerImage = row.querySelector('.parallax-img');
        const text = row.querySelector('.project-text');

        if (innerImage) {
          gsap.fromTo(innerImage,
            { scale: 1 },
            {
              scale: 1.05,
              ease: "none",
              scrollTrigger: {
                trigger: index === 0 ? containerRef.current : row,
                containerAnimation: index === 0 ? null : scrollTween,
                start: index === 0 ? "top bottom" : "left right",
                end: index === 0 ? "bottom top" : "right left",
                scrub: true,
              }
            }
          );
        }

        gsap.fromTo(text,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
              trigger: index === 0 ? containerRef.current : row,
              containerAnimation: index === 0 ? null : scrollTween,
              start: index === 0 ? "top 70%" : "left center",
              toggleActions: "play none none reverse"
            }
          }
        );
      });

      return () => {
        if (scrollTween) scrollTween.kill();
      };
    });

    mm.add("(max-width: 767px)", () => {
      // Mobile - Scroll vertical natural
      const sections = gsap.utils.toArray('.project-row');

      // EXACT JUMP FOR MOBILE (vertical)
      if (returnToProjectId) {
        const idx = projects.findIndex(p => p.id === returnToProjectId);
        if (idx > 0) {
          setTimeout(() => {
            const targetEl = sections[idx];
            if (targetEl) {
              const rect = targetEl.getBoundingClientRect();
              const targetY = window.scrollY + rect.top;
              
              if (window.lenis) {
                window.lenis.scrollTo(targetY, { immediate: true });
              } else {
                window.scrollTo(0, targetY);
              }
            }
          }, 100);
        }
      }

      sections.forEach((row, index) => {
        const innerImage = row.querySelector('.parallax-img');
        const text = row.querySelector('.project-text');

        if (innerImage) {
          gsap.fromTo(innerImage,
            { scale: 0.95, opacity: 0.5 },
            {
              scale: 1,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: row,
                start: index === 0 ? "top 95%" : "top 85%",
                end: "center center",
                scrub: true,
              }
            }
          );
        }

        gsap.fromTo(text,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
              trigger: row,
              start: index === 0 ? "top 95%" : "top 85%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section 
      id="projetos"
      ref={containerRef} 
      className="w-full h-auto md:h-[100vh] overflow-x-hidden md:overflow-hidden relative"
    >
      <h2 className="sr-only">Projetos e Estudos de Caso da Vitrine Web</h2>
      {/* Title "Projetos" Desktop */}
      <div className="hidden md:flex absolute top-12 left-1/2 -translate-x-1/2 z-50 pointer-events-none items-center gap-3 opacity-60">
        <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
        <span className="text-xs font-bold tracking-widest uppercase">Projetos</span>
        <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
      </div>

      {/* Progress Dots — Desktop Only */}
      <div className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 gap-3 z-50">
        {projects.map((_, i) => (
          <div 
            key={i} 
            ref={el => dotsRef.current[i] = el}
            className="w-2 h-2 rounded-full bg-current transition-opacity duration-300"
            style={{ opacity: i === 0 ? 1 : 0.2 }}
          />
        ))}
      </div>

      {/* Navigation Arrows (Desktop Only) */}
      <div className="hidden md:flex absolute top-1/2 -translate-y-1/2 w-full justify-between px-4 lg:px-8 pointer-events-none z-50">
        <button 
          ref={prevBtnRef}
          onClick={handlePrev}
          className="opacity-0 -translate-x-4 pointer-events-none flex items-center justify-center gap-3 px-6 h-12 lg:h-14 rounded-full bg-white/20 backdrop-blur-xl border border-white/40 text-white shadow-2xl transition-all duration-300 hover:bg-white/40 hover:scale-105"
          aria-label="Projeto anterior"
          data-cursor="hover"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
          <span className="text-sm font-bold tracking-widest uppercase">Anterior</span>
        </button>
        <button 
          ref={nextBtnRef}
          onClick={handleNext}
          className="opacity-100 translate-x-0 pointer-events-auto flex items-center justify-center gap-3 px-6 h-12 lg:h-14 rounded-full bg-white/20 backdrop-blur-xl border border-white/40 text-white shadow-2xl transition-all duration-300 hover:bg-white/40 hover:scale-105"
          aria-label="Próximo projeto"
          data-cursor="hover"
        >
          <span className="text-sm font-bold tracking-widest uppercase">Ver mais projetos</span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
        </button>
      </div>

      <div 
        ref={wrapperRef} 
        style={{ '--total-projects': projects.length }}
        className="projects-horizontal-track flex flex-col md:flex-row flex-nowrap w-full h-full"
      >
        {projects.map((project, index) => {
          const isEven = index % 2 === 0;
          
          return (
            <div 
              key={project.id} 
              className="project-row relative w-full md:w-screen h-auto md:h-screen shrink-0 flex items-center justify-center px-4 py-24 md:py-0 md:pb-16 md:px-16 lg:px-24 xl:px-32 border-b border-white/5 md:border-none last:border-none"
            >
              <div className="max-w-[100rem] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-24 items-center">
                
                <div className={`project-text flex flex-col items-start justify-center py-6 lg:py-0 ${isEven ? 'order-2 lg:order-1' : 'order-2 lg:order-2 lg:pl-16 xl:pl-24'}`}>
                  <div>
                    <div className="flex items-center gap-3 mb-4 pt-2">
                      <span className="text-xs font-bold tracking-widest uppercase opacity-50">0{index + 1} / 0{projects.length}</span>
                      <span className="text-[11px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full border border-white/20 bg-white/5 opacity-70">
                        {project.category}
                      </span>
                    </div>
                    <h3 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight leading-tight">{project.title}</h3>
                    <p className="text-base md:text-lg opacity-80 mb-8 leading-relaxed max-w-xl">
                      {project.description}
                    </p>
                    
                    <ul className="space-y-4 mb-8 w-full max-w-md">
                      {project.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm md:text-base">
                          <div className="w-1.5 h-1.5 rounded-full bg-current shrink-0"></div>
                          <span className="opacity-90">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className={`mt-4 md:mt-6 flex flex-col items-start gap-3 ${!isEven ? 'lg:ml-8' : ''}`}>
                    <a href={`/cases/${({ pacex: 'pacex-ai', 'thaissa-simitan': 'thaissa-simitan', 'junior-moveis': 'junior-moveis', 'adventista-play': 'adventista-play', 'dentista-cassiano': 'dr-cassiano', 'gestao-colaboradores': 'gestao-corporativa' })[project.id] || project.id}`} data-cursor="hover" aria-label={`Ver estudo de caso completo do projeto ${project.title}`} className="px-6 py-3 md:px-8 md:py-4 border border-current rounded-full uppercase tracking-widest text-xs md:text-sm hover:bg-[#1E293B] hover:text-[#F0F4F8] transition-colors duration-300">Ver Estudo de Caso</a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="hover"
                        aria-label={`Visitar projeto ${project.title} online`}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-[#1E293B] text-[#F0F4F8] rounded-full uppercase tracking-widest text-xs md:text-sm font-semibold hover:bg-black transition-all duration-300 shadow-md group"
                      >
                        <span>Visitar Projeto</span>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                      </a>
                    )}
                  </div>
                </div>

                <div className={`w-full flex items-center justify-center ${isEven ? 'order-1 lg:order-2' : 'order-1 lg:order-1'}`}>
                  <HoverDeformImage 
                    outerClassName="project-image-container relative w-full h-[45vh] lg:h-[500px] max-h-[520px] overflow-hidden rounded-2xl"
                    innerClassName="bg-zinc-900 shadow-2xl w-full h-full flex items-center justify-center overflow-hidden"
                  >
                    {project.images ? (
                      <div className="w-full h-full flex items-center justify-center gap-2 md:gap-4 p-4 md:p-8 bg-zinc-800">
                        {project.images.map((img, idx) => (
                          <img key={idx} src={img} loading="lazy" decoding="async" 
                            alt={`${project.title} - ${project.category} desenvolvido pela Vitrine Web (tela ${idx + 1})`}
                            className={`w-[30%] max-w-[200px] aspect-[9/16] object-contain rounded-xl md:rounded-2xl shadow-xl transform transition-all duration-500 ${
                              idx === 1 ? 'scale-110 z-10 -translate-y-4' : 'scale-95 opacity-70 hover:opacity-100 hover:scale-105'
                            }`}
                          />
                        ))}
                      </div>
                    ) : (
                      <img src={project.image} loading="lazy" decoding="async" 
                        alt={`${project.title} - ${project.category} desenvolvido pela Vitrine Web`} 
                        className="parallax-img w-full h-full object-contain object-center p-4 md:p-8"
                      />
                    )}
                  </HoverDeformImage>
                </div>

              </div>
              <button
                onClick={() => {
                  const nextSection = document.getElementById('sobre-nos');
                  if (nextSection) {
                    if (window.lenis) {
                      window.lenis.scrollTo(nextSection, { offset: 0, duration: 1.2 });
                    } else {
                      nextSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }
                }}
                className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 items-center justify-center gap-3 px-6 md:px-8 py-3 rounded-full bg-zinc-900/90 backdrop-blur-xl border border-white/10 text-white shadow-2xl hover:bg-zinc-800 transition-all duration-300 hover:scale-105 z-10"
                data-cursor="hover"
                aria-label="Ir para a próxima seção"
              >
                <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest whitespace-nowrap">Conheça a equipe</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-bounce"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};
