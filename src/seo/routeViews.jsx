import React from 'react';
import App from '../App.jsx';
import { LandingPageService } from '../pages/LandingPageService.jsx';
import { SistemasWebService } from '../pages/SistemasWebService.jsx';
import { ErpService } from '../pages/ErpService.jsx';
import { AiAutomationService } from '../pages/AiAutomationService.jsx';
import { VerticalLandingTemplate } from '../pages/VerticalLandingTemplate.jsx';
import { CasesHubPage } from '../pages/CasesHubPage.jsx';
import { CaseStudyPage } from '../pages/CaseStudyPage.jsx';
import { BlogHubPage } from '../pages/BlogHubPage.jsx';
import { BlogPostPage } from '../pages/BlogPostPage.jsx';
import { EnHomePage } from '../pages/en/EnHomePage.jsx';
import { EnServicePage } from '../pages/en/EnServicePage.jsx';
import { NotFoundPage } from '../pages/NotFoundPage.jsx';
import { normalizePathname } from './routesManifest.js';

export function getRouteElement(pathname = '/') {
  const path = normalizePathname(pathname);

  if (path === '/') return <App />;
  if (path === '/criacao-de-landing-page') return <LandingPageService />;
  if (path === '/desenvolvimento-de-sistemas-web') return <SistemasWebService />;
  if (path === '/sistema-erp-sob-medida') return <ErpService />;
  if (path === '/automacao-e-agentes-de-ia') return <AiAutomationService />;

  if (
    path === '/sites-para-clinicas-e-medicos' ||
    path === '/sites-para-marcenarias-e-arquitetura' ||
    path === '/sites-para-advogados-e-escritorios'
  ) {
    return <VerticalLandingTemplate slug={path.slice(1)} />;
  }

  if (path === '/cases') return <CasesHubPage locale="pt" />;
  if (path.startsWith('/cases/')) {
    return <CaseStudyPage slug={path.replace('/cases/', '')} locale="pt" />;
  }

  if (path === '/blog') return <BlogHubPage locale="pt" />;
  if (path.startsWith('/blog/')) {
    return <BlogPostPage slug={path.replace('/blog/', '')} locale="pt" />;
  }

  if (path === '/en') return <EnHomePage />;
  if (path === '/en/custom-web-development') return <EnServicePage serviceKey="en-web" />;
  if (path === '/en/custom-erp-software') return <EnServicePage serviceKey="en-erp" />;
  if (path === '/en/ai-agents-and-automation') return <EnServicePage serviceKey="en-ai" />;
  if (path === '/en/high-conversion-landing-pages') return <EnServicePage serviceKey="en-lp" />;

  if (path === '/en/case-studies') return <CasesHubPage locale="en" />;
  if (path.startsWith('/en/case-studies/')) {
    return <CaseStudyPage slug={path.replace('/en/case-studies/', '')} locale="en" />;
  }

  if (path === '/en/insights') return <BlogHubPage locale="en" />;
  if (path.startsWith('/en/insights/')) {
    return <BlogPostPage slug={path.replace('/en/insights/', '')} locale="en" />;
  }

  return <NotFoundPage />;
}
