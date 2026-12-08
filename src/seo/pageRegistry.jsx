import React from 'react';
import { AppShell } from '../components/AppShell.jsx';

export { NAV_TABS, resolveRouteMeta } from './navConfig.js';
export { getRouteElement } from './routeViews.jsx';

export function getPageElement(pathname = '/') {
  return <AppShell initialPath={pathname} />;
}
