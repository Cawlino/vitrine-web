import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { NavigationProvider, useNavigation } from '../context/NavigationContext.jsx';
import { SmoothScrollProvider } from './SmoothScrollProvider.jsx';
import { CustomCursor } from './CustomCursor.jsx';
import { Background2D } from './Background2D.jsx';
import { SiteHeader } from './SiteHeader.jsx';
import { resolveRouteMeta } from '../seo/navConfig.js';
import { getRouteElement } from '../seo/routeViews.jsx';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

function killPageScrollTriggers() {
  ScrollTrigger.getAll().forEach((st) => {
    if (!String(st.vars?.id || '').startsWith('bg-')) {
      st.kill();
    }
  });
}

const ShellViewport = () => {
  const { currentPath, navigationRequest, scrollToHash } = useNavigation();
  const [displayedPath, setDisplayedPath] = useState(currentPath);

  const stageRef = useRef(null);
  const activeTweenRef = useRef(null);
  const handledReqIdRef = useRef(0);
  const navSeqRef = useRef(0);
  const pendingEnterRef = useRef(null);

  useEffect(() => {
    if (navigationRequest.id === handledReqIdRef.current) return;
    handledReqIdRef.current = navigationRequest.id;

    const { path: nextPath, hash, direction } = navigationRequest;
    const stage = stageRef.current;

    navSeqRef.current += 1;
    const seq = navSeqRef.current;

    if (activeTweenRef.current) {
      activeTweenRef.current.kill();
      activeTweenRef.current = null;
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const performSwap = (enterSpec) => {
      killPageScrollTriggers();

      if (window.lenis) {
        window.lenis.stop();
        window.lenis.scrollTo(0, { immediate: true });
      }
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;

      pendingEnterRef.current = enterSpec;
      flushSync(() => {
        setDisplayedPath(nextPath);
      });
    };

    if (!stage || reducedMotion) {
      performSwap({ direction, hash, seq, reducedMotion: true });
      return;
    }

    const exitVars =
      direction === 'locale'
        ? { y: -12, opacity: 0, duration: 0.14, ease: 'power2.in' }
        : {
            x: direction === 'backward' ? 64 : -64,
            opacity: 0,
            duration: 0.14,
            ease: 'power2.in',
          };

    gsap.set(stage, { willChange: 'transform, opacity' });
    activeTweenRef.current = gsap.to(stage, {
      ...exitVars,
      onComplete: () => {
        if (seq !== navSeqRef.current) return;
        activeTweenRef.current = null;
        performSwap({ direction, hash, seq, reducedMotion: false });
      },
    });
  }, [navigationRequest]);

  useIsomorphicLayoutEffect(() => {
    const pending = pendingEnterRef.current;
    if (!pending) return;
    pendingEnterRef.current = null;

    const { direction, hash, seq, reducedMotion } = pending;
    const stage = stageRef.current;

    const finalizeTransition = () => {
      if (seq !== navSeqRef.current) return;
      if (stage) {
        gsap.set(stage, { clearProps: 'transform,opacity,willChange' });
      }
      if (window.lenis) {
        window.lenis.start();
      }
      requestAnimationFrame(() => {
        if (seq !== navSeqRef.current) return;
        ScrollTrigger.refresh(true);
        if (hash) {
          scrollToHash(hash);
        }
      });
    };

    if (!stage || reducedMotion) {
      finalizeTransition();
      return;
    }

    const enterFrom =
      direction === 'locale'
        ? { y: 16, x: 0, opacity: 0 }
        : { x: direction === 'backward' ? -84 : 84, y: 0, opacity: 0 };

    gsap.set(stage, { ...enterFrom, willChange: 'transform, opacity' });
    activeTweenRef.current = gsap.to(stage, {
      x: 0,
      y: 0,
      opacity: 1,
      duration: 0.26,
      ease: 'power3.out',
      onComplete: () => {
        activeTweenRef.current = null;
        finalizeTransition();
      },
    });
  }, [displayedPath, scrollToHash]);

  // Safety cleanup on unmount
  useEffect(() => {
    return () => {
      if (activeTweenRef.current) {
        activeTweenRef.current.kill();
      }
      if (typeof window !== 'undefined' && window.lenis) {
        window.lenis.start();
      }
    };
  }, []);

  const displayedRoute = useMemo(() => resolveRouteMeta(displayedPath), [displayedPath]);
  const pageContent = useMemo(() => getRouteElement(displayedPath), [displayedPath]);

  return (
    <>
      <CustomCursor />
      <Background2D watermarkText={displayedRoute.watermark} />
      <SiteHeader />
      <div ref={stageRef} className="page-stage relative z-10 w-full">
        {pageContent}
      </div>
    </>
  );
};

export const AppShell = ({ initialPath = '/' }) => {
  return (
    <NavigationProvider initialPath={initialPath}>
      <SmoothScrollProvider>
        <ShellViewport />
      </SmoothScrollProvider>
    </NavigationProvider>
  );
};
