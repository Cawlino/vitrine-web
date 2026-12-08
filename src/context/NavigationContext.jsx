import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { resolveRouteMeta } from '../seo/navConfig.js';
import { getCanonicalUrl, getRouteMeta, normalizePathname } from '../seo/routesManifest.js';
import { markSpaNavigation } from '../entries/mountPage.jsx';
import { trackPageView } from '../lib/analytics.js';

const NavigationContext = createContext(null);

export function scrollToHash(hash, { immediate = false } = {}) {
  if (typeof window === 'undefined' || !hash) return;
  if (hash === '#top') {
    if (window.lenis) {
      window.lenis.scrollTo(0, immediate ? { immediate: true } : { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
    }
    return;
  }

  let el = null;
  try {
    el = document.querySelector(hash);
  } catch {
    return;
  }
  if (!el) return;

  if (window.lenis) {
    window.lenis.scrollTo(el, immediate ? { immediate: true } : { duration: 1.2 });
  } else {
    el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' });
  }
}

function syncDocumentHead(pathname) {
  if (typeof document === 'undefined') return;
  const meta = getRouteMeta(pathname);
  const resolved = resolveRouteMeta(pathname);

  document.documentElement.lang = meta?.htmlLang || (resolved.locale === 'en' ? 'en' : 'pt-BR');

  if (meta?.title) {
    document.title = meta.title;
  }

  if (meta?.description) {
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
  }

  const canonicalEl = document.querySelector('link[rel="canonical"]');
  if (canonicalEl) {
    canonicalEl.setAttribute('href', getCanonicalUrl(pathname));
  }

  trackPageView(pathname, meta?.title);
}

function computeDirection(fromRoute, toRoute, explicitDirection = null) {
  if (fromRoute.locale !== toRoute.locale) return 'locale';
  if (explicitDirection === 'forward' || explicitDirection === 'backward' || explicitDirection === 'locale') {
    return explicitDirection;
  }
  if (fromRoute.tabIndex >= 0 && toRoute.tabIndex >= 0 && fromRoute.tabIndex !== toRoute.tabIndex) {
    return toRoute.tabIndex > fromRoute.tabIndex ? 'forward' : 'backward';
  }
  if (fromRoute.tabIndex === toRoute.tabIndex && fromRoute.depth !== toRoute.depth) {
    return toRoute.depth > fromRoute.depth ? 'forward' : 'backward';
  }
  return 'forward';
}

export const NavigationProvider = ({ initialPath = '/', children }) => {
  const initialNormalized = normalizePathname(initialPath);
  const [currentPath, setCurrentPath] = useState(initialNormalized);
  const [navigationRequest, setNavigationRequest] = useState(() => ({
    id: 0,
    path: initialNormalized,
    hash: '',
    direction: 'forward',
  }));

  const currentPathRef = useRef(initialNormalized);
  const requestIdRef = useRef(0);

  const navigate = useCallback((to, options = {}) => {
    if (typeof window === 'undefined' || !to) return;

    const { replace = false, direction = null, fromPopState = false } = options;

    let url;
    try {
      url = new URL(to, window.location.origin);
    } catch {
      return;
    }

    if (url.origin !== window.location.origin) {
      window.location.assign(url.href);
      return;
    }

    const nextPath = normalizePathname(url.pathname);
    const nextHash = url.hash || '';
    const prevPath = currentPathRef.current;

    if (nextPath === prevPath) {
      if (!fromPopState && nextHash && window.location.hash !== nextHash) {
        window.history.replaceState(null, '', `${nextPath}${url.search}${nextHash}`);
      }
      if (nextHash) {
        scrollToHash(nextHash);
      } else {
        scrollToHash('#top');
      }
      return;
    }

    markSpaNavigation();

    const fromRoute = resolveRouteMeta(prevPath);
    const toRoute = resolveRouteMeta(nextPath);
    const resolvedDirection = computeDirection(
      fromRoute,
      toRoute,
      fromPopState && !direction ? (toRoute.depth < fromRoute.depth ? 'backward' : null) : direction
    );

    if (!fromPopState) {
      const targetUrl = `${nextPath}${url.search}${nextHash}`;
      if (replace) {
        window.history.replaceState(null, '', targetUrl);
      } else {
        window.history.pushState(null, '', targetUrl);
      }
    }

    currentPathRef.current = nextPath;
    setCurrentPath(nextPath);
    syncDocumentHead(nextPath);

    requestIdRef.current += 1;
    setNavigationRequest({
      id: requestIdRef.current,
      path: nextPath,
      hash: nextHash,
      direction: resolvedDirection,
    });
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handlePopState = () => {
      const target = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      navigate(target, { fromPopState: true });
    };

    const handleDocumentClick = (e) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor = e.target?.closest?.('a[href]');
      if (!anchor) return;

      const targetAttr = anchor.getAttribute('target');
      if (targetAttr && targetAttr !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const rawHref = anchor.getAttribute('href') || '';
      if (
        !rawHref ||
        rawHref.startsWith('mailto:') ||
        rawHref.startsWith('tel:') ||
        rawHref.startsWith('javascript:')
      ) {
        return;
      }

      let parsed;
      try {
        parsed = new URL(rawHref, window.location.origin);
      } catch {
        return;
      }

      if (parsed.origin !== window.location.origin) return;

      // Let static asset downloads/files behave normally
      if (/\.(pdf|png|jpg|jpeg|webp|svg|xml|txt|json)$/i.test(parsed.pathname)) return;

      e.preventDefault();
      navigate(`${parsed.pathname}${parsed.search}${parsed.hash}`);
    };

    window.addEventListener('popstate', handlePopState);
    document.addEventListener('click', handleDocumentClick);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('click', handleDocumentClick);
    };
  }, [navigate]);

  const route = useMemo(() => resolveRouteMeta(currentPath), [currentPath]);

  const value = useMemo(
    () => ({
      currentPath,
      route,
      navigationRequest,
      navigate,
      scrollToHash,
    }),
    [currentPath, route, navigationRequest, navigate]
  );

  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>;
};

export function useNavigation() {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    return {
      currentPath: '/',
      route: resolveRouteMeta('/'),
      navigationRequest: { id: 0, path: '/', hash: '', direction: 'forward' },
      navigate: () => {},
      scrollToHash,
    };
  }
  return ctx;
}
