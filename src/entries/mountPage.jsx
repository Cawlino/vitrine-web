import { flushSync } from 'react-dom';
import { createRoot, hydrateRoot } from 'react-dom/client';

let hasNavigatedClientSide = false;

export function markSpaNavigation() {
  hasNavigatedClientSide = true;
}

export function mountPage(page) {
  const container = document.getElementById('root');
  if (!container) return;

  if (container.firstElementChild) {
    hydrateRoot(container, page);
    return;
  }

  const root = createRoot(container);
  flushSync(() => root.render(page));
}

export function shouldAnimatePageIntro() {
  if (typeof window === 'undefined') return false;
  if (hasNavigatedClientSide) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;

  const previousUrl = window.navigation?.activation?.from?.url;
  return !('PageRevealEvent' in window && previousUrl && new URL(previousUrl).origin === window.location.origin);
}
