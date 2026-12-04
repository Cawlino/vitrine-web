import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Globe } from 'lucide-react';
import { MobileMenu } from './MobileMenu';
import { shouldAnimatePageIntro } from '../entries/mountPage.jsx';

export const Header = ({ onNavigate }) => {
  const containerRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!shouldAnimatePageIntro()) return;
    // Animate both header layers simultaneously
    const intro = gsap.fromTo(containerRef.current.children,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.5 }
    );
    return () => intro.revert();
  }, []);

  return (
    <>
      <div ref={containerRef}>
        {/* LAYER 1: Logo Only (No Blend Mode, purely visual) */}
        <header className="fixed top-0 left-0 w-full z-40 px-4 py-4 sm:px-6 sm:py-5 md:px-8 md:py-6 flex justify-between items-center pointer-events-none">
          <div className="flex items-center gap-0.5">
            <img 
              src="/logo-symbol.png" 
              alt="Vitrine Web" 
              className="h-6 md:h-7 w-auto object-contain"
            />
            <span className="font-bold text-xl tracking-tighter opacity-0 select-none">
              Vitrine Web
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-xs uppercase tracking-widest font-medium pr-8 opacity-0 select-none">
            <span>Serviços</span>
            <span>Cases</span>
            <span>Blog</span>
            <span>Sobre Nós</span>
            <span>Contato</span>
            <span>EN</span>
          </nav>
          <div className="md:hidden font-medium text-sm tracking-widest uppercase opacity-0 select-none">
            Menu
          </div>
        </header>

        {/* LAYER 2: Text Only (Mix Blend Difference, handles clicks) */}
        <header className={`fixed top-0 left-0 w-full ${isMenuOpen ? 'z-[60]' : 'z-50'} px-4 py-4 sm:px-6 sm:py-5 md:px-8 md:py-6 flex justify-between items-center mix-blend-difference text-white pointer-events-none transition-all duration-300`}>
          <div 
            className="flex items-center gap-0.5 group pointer-events-auto cursor-pointer"
            data-cursor="hover"
            onClick={() => {
              if(isMenuOpen) setIsMenuOpen(false);
              onNavigate('home', '#top');
            }}
          >
            <img 
              src="/logo-symbol.png" 
              alt="" 
              className="h-6 md:h-7 w-auto object-contain opacity-0"
            />
            <span className="font-bold text-xl tracking-tighter group-hover:opacity-70 transition-opacity">
              Vitrine Web
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6 text-xs uppercase tracking-widest font-medium pr-8 pointer-events-auto">
            <button className="hover:opacity-60 transition-opacity cursor-pointer" onClick={() => onNavigate('home', '#servicos')}>Serviços</button>
            <a href="/cases" className="hover:opacity-60 transition-opacity" data-cursor="hover">Cases</a>
            <a href="/blog" className="hover:opacity-60 transition-opacity" data-cursor="hover">Blog</a>
            <button className="hover:opacity-60 transition-opacity cursor-pointer" onClick={() => onNavigate('home', '#sobre-nos')}>Sobre Nós</button>
            <button className="hover:opacity-60 transition-opacity cursor-pointer" onClick={() => onNavigate('home', '#contato')}>Contato</button>
            <a
              href="/en"
              data-track="language_switch"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-current/60 rounded-full font-bold hover:opacity-70 transition-opacity"
              aria-label="Switch to Global English version"
              data-cursor="hover"
            >
              <Globe size={13} />
              <span>EN</span>
            </a>
          </nav>
          
          <button 
            className="md:hidden font-medium text-sm tracking-widest uppercase pointer-events-auto hover:opacity-70 transition-opacity"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? 'Fechar' : 'Menu'}
          </button>
        </header>
      </div>
      
      <MobileMenu 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)} 
        onNavigate={onNavigate} 
      />
    </>
  );
};
