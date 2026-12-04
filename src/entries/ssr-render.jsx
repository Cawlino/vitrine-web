import React, { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { getPageElement } from '../seo/pageRegistry.jsx';

export function renderRoute(pathname) {
  return renderToString(<StrictMode>{getPageElement(pathname)}</StrictMode>);
}
