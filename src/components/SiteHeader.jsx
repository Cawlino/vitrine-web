import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Globe, Menu, X } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext.jsx';
import { NAV_TABS } from '../seo/navConfig.js';
import { getSwitchLocalePath } from '../seo/routesManifest.js';
import { shouldAnimatePageIntro } from '../entries/mountPage.jsx';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const headerPosition = 'fixed inset-x-0 top-0 h-20 sm:h-[88px] lg:h-[84px] px-4 sm:px-6 md:px-8';
const focusStyle = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current';

export const SiteHeader = () => {
  const { currentPath, route, scrollToHash } = useNavigation();
  const locale = route.locale || 'pt';
  const isEn = locale === 'en';
  const switchPath = getSwitchLocalePath(currentPath);
  const navTabs = NAV_TABS[locale] || NAV_TABS.pt;

  const containerRef = useRef(null);
  const navRef = useRef(null);
  const indicatorRef = useRef(null);
  const tabRefs = useRef({});
  const mobileOverlayRef = useRef(null);
  const mobileLinksRef = useRef([]);

  const hasMountedIndicatorRef = useRef(false);
  const prevLocaleRef = useRef(locale);
  const hasOpenedMenuOnceRef = useRef(false);

  const [openMenuPath, setOpenMenuPath] = useState(null);
  const isMobileMenuOpen = openMenuPath === currentPath;

  // Initial page load header intro (only on initial hard load, never on SPA navigation)
  useEffect(() => {
    if (!shouldAnimatePageIntro() || !containerRef.current) return undefined;
    const intro = gsap.fromTo(
      containerRef.current.children,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2, clearProps: 'transform,opacity' }
    );
    return () => intro.revert();
  }, []);

  // Subtle cross-locale text transition inside the fixed header
  useEffect(() => {
    if (prevLocaleRef.current === locale) return;
    prevLocaleRef.current = locale;
    if (typeof window === 'undefined' || !navRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const items = navRef.current.querySelectorAll('a');
    if (items.length === 0) return;

    gsap.fromTo(
      items,
      { opacity: 0.25, y: 4 },
      { opacity: 1, y: 0, duration: 0.26, stagger: 0.015, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
  }, [locale]);

  // Sliding active tab indicator
  useIsomorphicLayoutEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const updateIndicator = (animate) => {
      const indicator = indicatorRef.current;
      const activeEl = route.tabKey ? tabRefs.current[route.tabKey] : null;
      if (!indicator) return;

      if (!activeEl) {
        gsap.to(indicator, { opacity: 0, duration: animate ? 0.2 : 0 });
        return;
      }

      const targetX = activeEl.offsetLeft;
      const targetW = activeEl.offsetWidth;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!animate || reducedMotion) {
        gsap.set(indicator, { x: targetX, width: targetW, opacity: 1 });
      } else {
        gsap.to(indicator, {
          x: targetX,
          width: targetW,
          opacity: 1,
          duration: 0.36,
          ease: 'power3.out',
        });
      }
    };

    const shouldAnimate = hasMountedIndicatorRef.current;
    hasMountedIndicatorRef.current = true;
    updateIndicator(shouldAnimate);

    const handleResize = () => updateIndicator(false);
    window.addEventListener('resize', handleResize);

    let cancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) updateIndicator(false);
      });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('resize', handleResize);
    };
  }, [route.tabKey, locale]);

  // Mobile menu GSAP radial reveal + body scroll lock
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const overlay = mobileOverlayRef.current;
    if (!overlay) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isMobileMenuOpen) {
      hasOpenedMenuOnceRef.current = true;
      document.body.style.overflow = 'hidden';
      if (window.lenis) window.lenis.stop();

      const links = mobileLinksRef.current.filter(Boolean);
      gsap.killTweensOf([overlay, ...links]);

      if (reducedMotion) {
        gsap.set(overlay, { clipPath: 'circle(150% at top right)' });
        gsap.set(links, { y: 0, opacity: 1 });
      } else {
        gsap.fromTo(
          overlay,
          { clipPath: 'circle(0% at top right)' },
          { clipPath: 'circle(150% at top right)', duration: 0.65, ease: 'power3.inOut' }
        );
        gsap.fromTo(
          links,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42, stagger: 0.05, delay: 0.18, ease: 'power3.out', clearProps: 'transform' }
        );
      }
    } else {
      document.body.style.overflow = '';
      if (window.lenis) window.lenis.start();

      if (hasOpenedMenuOnceRef.current) {
        gsap.killTweensOf(overlay);
        if (reducedMotion) {
          gsap.set(overlay, { clipPath: 'circle(0% at top right)' });
        } else {
          gsap.to(overlay, {
            clipPath: 'circle(0% at top right)',
            duration: 0.45,
            ease: 'power3.inOut',
          });
        }
      }
    }

    return () => {
      document.body.style.overflow = '';
      if (window.lenis) window.lenis.start();
    };
  }, [isMobileMenuOpen]);

  const ctaHref = isEn
    ? '#briefing'
    : 'https://wa.me/554488680905?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Vitrine%20Web%20e%20gostaria%20de%20um%20or%C3%A7amento.';

  const handleCtaClick = (e) => {
    if (isEn) {
      e.preventDefault();
      setOpenMenuPath(null);
      scrollToHash('#briefing');
    } else {
      setOpenMenuPath(null);
    }
  };

  return (
    <>
      <div ref={containerRef}>
        <div aria-hidden="true" className={`${headerPosition} z-[49] flex items-center pointer-events-none`}>
          <img src="/logo-symbol.png" alt="" className="h-6 md:h-7 w-auto object-contain" />
        </div>

        <header
          className={`${headerPosition} ${
            isMobileMenuOpen ? 'z-[60]' : 'z-50'
          } flex justify-between items-center mix-blend-difference text-white pointer-events-none`}
        >
          <a
            href={isEn ? '/en' : '/'}
            className={`flex items-center gap-0.5 shrink-0 pointer-events-auto hover:opacity-80 ${focusStyle}`}
            data-cursor="hover"
            aria-label={isEn ? 'Vitrine Web - Home' : 'Vitrine Web - Início'}
          >
            <img src="/logo-symbol.png" alt="" className="h-6 md:h-7 w-auto object-contain opacity-0" />
            <span className="font-bold text-lg xl:text-xl tracking-tighter whitespace-nowrap">Vitrine Web</span>
          </a>

          <nav
            ref={navRef}
            aria-label={isEn ? 'Primary navigation' : 'Navegação principal'}
            className="relative hidden lg:flex items-center lg:gap-3.5 xl:gap-6 text-[11px] xl:text-xs uppercase tracking-[0.08em] xl:tracking-widest font-medium pointer-events-auto"
          >
            {navTabs.map((item) => {
              const isActive = route.tabKey === item.key;
              return (
                <a
                  key={item.key}
                  ref={(el) => {
                    if (el) tabRefs.current[item.key] = el;
                  }}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-1 whitespace-nowrap transition-opacity ${focusStyle} ${
                    isActive ? 'opacity-100 font-semibold' : 'opacity-80 hover:opacity-100'
                  }`}
                  data-cursor="hover"
                >
                  {item.label}
                </a>
              );
            })}

            <span
              ref={indicatorRef}
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1 left-0 h-[2px] bg-current rounded-full will-change-transform opacity-0"
            />
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5 lg:gap-2 xl:gap-3 shrink-0">
            <a
              href={switchPath}
              data-track="language_switch"
              className={`inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-1.5 xl:py-2 border border-current/60 text-[11px] font-bold uppercase tracking-wider rounded-full pointer-events-auto hover:opacity-80 whitespace-nowrap ${focusStyle}`}
              aria-label={isEn ? 'Mudar para Português' : 'Switch to English'}
              data-cursor="hover"
            >
              <Globe size={13} />
              <span>{isEn ? 'PT' : 'EN'}</span>
            </a>

            <a
              href={ctaHref}
              target={isEn ? undefined : '_blank'}
              rel={isEn ? undefined : 'noopener noreferrer'}
              onClick={handleCtaClick}
              className={`hidden sm:inline-flex items-center gap-1.5 xl:gap-2 px-4 lg:px-3.5 xl:px-5 py-2 xl:py-2.5 border border-current font-bold text-[11px] xl:text-xs uppercase tracking-wider rounded-full pointer-events-auto transition-opacity hover:opacity-80 whitespace-nowrap ${focusStyle}`}
              data-cursor="hover"
            >
              <span>{isEn ? 'Start a Project' : 'Solicitar Orçamento'}</span>
              <ArrowUpRight size={14} />
            </a>

            <button
              type="button"
              onClick={() => setOpenMenuPath((prev) => (prev === currentPath ? null : currentPath))}
              className={`lg:hidden p-3 min-w-[48px] min-h-[48px] flex items-center justify-center rounded-lg pointer-events-auto hover:opacity-80 ${focusStyle}`}
              aria-label={
                isMobileMenuOpen
                  ? isEn
                    ? 'Close menu'
                    : 'Fechar menu'
                  : isEn
                    ? 'Open menu'
                    : 'Abrir menu'
              }
              aria-expanded={isMobileMenuOpen}
              aria-controls="site-mobile-menu"
              data-cursor="hover"
            >
              {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </header>
      </div>

      <div
        id="site-mobile-menu"
        ref={mobileOverlayRef}
        aria-hidden={!isMobileMenuOpen}
        style={{ clipPath: 'circle(0% at top right)' }}
        className={`fixed inset-0 z-[55] bg-[#0F172A] overflow-y-auto flex flex-col justify-start sm:justify-center items-center py-28 px-6 lg:hidden ${
          isMobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
      >
        <nav className="flex flex-col gap-4 text-center w-full max-w-sm">
          {navTabs.map((item, idx) => {
            const isActive = route.tabKey === item.key;
            return (
              <a
                key={item.key}
                ref={(el) => {
                  mobileLinksRef.current[idx] = el;
                }}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                tabIndex={isMobileMenuOpen ? undefined : -1}
                onClick={() => setOpenMenuPath(null)}
                className={`text-xl sm:text-2xl font-bold uppercase tracking-wider py-2 text-white transition-opacity ${focusStyle} ${
                  isActive ? 'underline decoration-2 underline-offset-8' : 'hover:opacity-80'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            ref={(el) => {
              mobileLinksRef.current[navTabs.length] = el;
            }}
            href={switchPath}
            data-track="language_switch"
            tabIndex={isMobileMenuOpen ? undefined : -1}
            onClick={() => setOpenMenuPath(null)}
            className="mt-2 inline-flex items-center justify-center gap-2 text-sm uppercase tracking-widest text-blue-300 font-bold py-2"
          >
            <Globe size={16} />
            <span>{isEn ? 'Versão em Português (BR/PT)' : 'Global English Version (EN)'}</span>
          </a>
          <a
            ref={(el) => {
              mobileLinksRef.current[navTabs.length + 1] = el;
            }}
            href={ctaHref}
            target={isEn ? undefined : '_blank'}
            rel={isEn ? undefined : 'noopener noreferrer'}
            tabIndex={isMobileMenuOpen ? undefined : -1}
            onClick={handleCtaClick}
            className="mt-4 inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#0F172A] font-extrabold text-sm uppercase tracking-wider rounded-full hover:bg-slate-100 shadow-xl min-h-[48px]"
          >
            <span>{isEn ? 'Request Proposal' : 'Falar no WhatsApp'}</span>
            <ArrowUpRight size={16} />
          </a>
        </nav>
      </div>
    </>
  );
};
