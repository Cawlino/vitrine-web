import React from 'react';
import App from '../App.jsx';
import { SmoothScrollProvider } from '../components/SmoothScrollProvider.jsx';
import { CustomCursor } from '../components/CustomCursor.jsx';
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

function withShell(element) {
  return (
    <SmoothScrollProvider>
      <CustomCursor />
      {element}
    </SmoothScrollProvider>
  );
}

export function getPageElement(pathname = '/') {
  const path = normalizePathname(pathname);

  if (path === '/') return <App />;
  if (path === '/criacao-de-landing-page') return withShell(<LandingPageService />);
  if (path === '/desenvolvimento-de-sistemas-web') return withShell(<SistemasWebService />);
  if (path === '/sistema-erp-sob-medida') return withShell(<ErpService />);
  if (path === '/automacao-e-agentes-de-ia') return withShell(<AiAutomationService />);

  if (
    path === '/sites-para-clinicas-e-medicos' ||
    path === '/sites-para-marcenarias-e-arquitetura' ||
    path === '/sites-para-advogados-e-escritorios'
  ) {
    return withShell(<VerticalLandingTemplate slug={path.slice(1)} />);
  }

  if (path === '/cases') return withShell(<CasesHubPage locale="pt" />);
  if (path.startsWith('/cases/')) {
    return withShell(<CaseStudyPage slug={path.replace('/cases/', '')} locale="pt" />);
  }

  if (path === '/blog') return withShell(<BlogHubPage locale="pt" />);
  if (path.startsWith('/blog/')) {
    return withShell(<BlogPostPage slug={path.replace('/blog/', '')} locale="pt" />);
  }

  if (path === '/en') return withShell(<EnHomePage />);
  if (path === '/en/custom-web-development') return withShell(<EnServicePage serviceKey="en-web" />);
  if (path === '/en/custom-erp-software') return withShell(<EnServicePage serviceKey="en-erp" />);
  if (path === '/en/ai-agents-and-automation') return withShell(<EnServicePage serviceKey="en-ai" />);
  if (path === '/en/high-conversion-landing-pages') return withShell(<EnServicePage serviceKey="en-lp" />);

  if (path === '/en/case-studies') return withShell(<CasesHubPage locale="en" />);
  if (path.startsWith('/en/case-studies/')) {
    return withShell(<CaseStudyPage slug={path.replace('/en/case-studies/', '')} locale="en" />);
  }

  if (path === '/en/insights') return withShell(<BlogHubPage locale="en" />);
  if (path.startsWith('/en/insights/')) {
    return withShell(<BlogPostPage slug={path.replace('/en/insights/', '')} locale="en" />);
  }

  return withShell(<NotFoundPage />);
}
