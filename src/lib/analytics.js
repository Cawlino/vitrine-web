import { inject, track } from '@vercel/analytics';
import { injectSpeedInsights } from '@vercel/speed-insights';

const UTM_STORAGE_KEY = 'vw_attribution_v1';
let initialized = false;

export function getAttribution() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function captureAttribution() {
  if (typeof window === 'undefined') return;
  try {
    const existing = getAttribution();
    const params = new URLSearchParams(window.location.search);
    const next = { ...existing };

    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach((key) => {
      const val = params.get(key);
      if (val) next[key] = val.slice(0, 120);
    });

    if (!next.referrer && document.referrer && !document.referrer.includes(window.location.hostname)) {
      next.referrer = document.referrer.slice(0, 250);
    }

    if (!next.landing_page) {
      next.landing_page = window.location.pathname;
    }

    window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage restrictions in private browsing
  }
}

function injectGa4(measurementId) {
  if (!measurementId || typeof document === 'undefined') return;
  if (document.getElementById('vw-ga4-script')) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    anonymize_ip: true,
    page_path: window.location.pathname,
  });

  const script = document.createElement('script');
  script.id = 'vw-ga4-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  const attribution = getAttribution();
  const payload = {
    page_path: window.location.pathname,
    locale: window.location.pathname.startsWith('/en') ? 'en' : 'pt',
    utm_source: attribution.utm_source || 'direct',
    utm_medium: attribution.utm_medium || 'none',
    ...params,
  };

  try {
    track(eventName, payload);
  } catch {
    // Analytics script may be blocked by ad blockers
  }

  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, payload);
    }
  } catch {
    // Ignore gtag failure
  }
}

export function trackPageView(pathname, title) {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', {
        page_path: pathname,
        page_title: title || document.title,
        page_location: window.location.href,
      });
    }
  } catch {
    // Ignore gtag failure
  }
}

export function initAnalytics() {
  if (typeof window === 'undefined' || initialized) return;
  initialized = true;

  captureAttribution();

  try {
    inject();
    injectSpeedInsights();
  } catch {
    // Ignore in local dev or restricted environments
  }

  const ga4Id = import.meta.env.VITE_GA4_ID;
  if (ga4Id) {
    injectGa4(ga4Id);
  }

  document.addEventListener('click', (event) => {
    const anchor = event.target?.closest?.('a[href]');
    if (!anchor) return;
    const href = anchor.getAttribute('href') || '';
    const label = (anchor.getAttribute('aria-label') || anchor.textContent || '').trim().slice(0, 80);

    if (href.includes('wa.me/')) {
      trackEvent('whatsapp_click', { cta_label: label });
    } else if (href.includes('cal.com') || href.includes('calendar.app.google') || anchor.dataset.track === 'schedule_call') {
      trackEvent('schedule_call_click', { cta_label: label });
    } else if (anchor.dataset.track === 'language_switch') {
      trackEvent('language_switch', { target_path: href });
    } else if (href.startsWith('mailto:')) {
      trackEvent('email_click', { cta_label: label });
    }
  });
}
