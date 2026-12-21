---
project: "portfolio-prototype"
type: decisions
status: active
updated: "2026-12-21"
tags:
  - upm
  - decisions
---

# Registro de Decisões Arquiteturais (ADRs)

- **Navegação:** [[STATUS]] · [[MEMORY]] · [[AGENTS]]

## ADR-001: Padronização de Favicons Quadrados 1:1 e Ícones PWA
- **Status:** Aceito
- **Contexto:** Google Search exige proporção 1:1 quadrada e múltiplos de 48px para exibir ícone nos snippets de pesquisa (SERP). Ícone anterior tinha proporção ~2:1 retangular, gerando fallback para o ícone de globo cinza.
- **Decisão:** Gerar `favicon.png` (512x512), `favicon-48x48.png` (48x48), `icon-192.png` (192x192), `icon-512.png` (512x512) e `apple-touch-icon.png` (180x180) com fundo escuro `#0F172A` para visibilidade perfeita no Google claro e escuro.
- **Consequências:** Favicons em total conformidade com diretrizes do Googlebot-Image.

## ADR-002: Redirecionamento 308 do Domínio Vercel para o Domínio Canônico `.com.br`
- **Status:** Aceito
- **Contexto:** `agenciavitrineweb.vercel.app` ainda servia HTTP 200 paralelo a `agenciavitrineweb.com.br`, gerando duplicidade de host e risco de canibalização SEO.
- **Decisão:** Adicionar regra de redirect permanente (`permanent: true`, HTTP 308) no `vercel.json` redirecionando qualquer requisição ao host `agenciavitrineweb.vercel.app` para `https://agenciavitrineweb.com.br/$1`.
- **Consequências:** Links antigos não quebram (404) e todo tráfego e autoridade SEO passam a consolidar exclusivamente em `https://agenciavitrineweb.com.br`.

## ADR-003: Classificação correta no onboarding do ChatGPT Business Hub
- **Status:** Em andamento — domínio verificado; aguardando acesso ao próximo passo
- **Contexto:** O Business Hub oferece “Em um local físico” (clientes visitam uma loja/escritório/local) ou “Por meio de uma loja online” (clientes compram no site/marketplace). O usuário esclareceu que a venda/contratação online ocorre via WhatsApp. Busca pelo domínio não revelou um perfil correspondente para reivindicar.
- **Decisão:** Seguir a opção online conforme confirmação do usuário e não cadastrar um endereço físico que não consta das fontes. O Business Hub solicitou um TXT de verificação DNS para `agenciavitrineweb.com.br`. Consulta pública mostra `a.sec.dns.br` e `c.sec.dns.br` como nameservers autoritativos; abrir o login do Registro.br para que o usuário autentique manualmente antes de qualquer alteração.
- **Consequências:** O TXT está publicado nos servidores autoritativos e resolvers públicos. O usuário informa que verificou o domínio no Business Hub; o estado seguinte não pôde ser confirmado porque o controle do navegador não está disponível nesta sessão. A marca e o site foram informados no rascunho; não inserir ou solicitar senha/OTP pelo agente.

## ADR-004 — Transições entre as páginas públicas

- **Status:** Aceito.
- **Contexto:** A home e os serviços são documentos distintos no Vite.
- **Decisão:** Habilitar View Transitions entre documentos. O script de entrada monta o React antes da captura do destino.
- **Consequências:** Links e histórico continuam nativos. A animação depende do suporte do navegador e da preferência de movimento.

## ADR-005: Pré-renderização Estática (SSG) de 36 Rotas e GEO (`llms.txt` + IndexNow)
- **Status:** Aceito
- **Contexto:** O site anterior entregava apenas 4 URLs com `<div id="root"></div>` vazio no HTML inicial (CSR puro), dificultando indexação rápida e deixando o conteúdo invisível para bots de busca por IA (`OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`) e Bing.
- **Decisão:** Implementar entrada universal (`src/entries/universal.jsx`) + renderização SSR no build (`src/entries/ssr-render.jsx` + `scripts/build-ssg.mjs`) a partir de um manifesto único (`src/seo/routesManifest.js`), pré-renderizando 36 URLs (20 PT + 16 EN) + `404.html`, `sitemap.xml` com `xhtml:link hreflang`, `llms.txt`, `llms-full.txt` e IndexNow (`vitrineweb-indexnow-2026`).
- **Consequências:** Zero dependência de frameworks pagos ou servidores SSR contínuos (custo R$ 0 na Vercel Hobby); todo conteúdo textual, Schema.org e `hreflang` chega pronto no primeiro byte HTML e hidrata com `hydrateRoot`.

## ADR-006: Expansão Internacional em `/en/` e Stack Gratuita de Conversão/Analytics
- **Status:** Aceito
- **Contexto:** A expansão internacional (EUA, Canadá, Reino Unido e Europa) precisa operar com orçamento R$ 0,00 sem diluir a autoridade do domínio recém-indexado `agenciavitrineweb.com.br` e atendendo ao comportamento B2B internacional (formulário + call + e-mail corporativo em vez de apenas WhatsApp).
- **Decisão:** Usar subdiretório `/en/` com `hreflang` recíproco (`pt-BR`, `pt`, `en`, `x-default`), criar Serverless Function `api/lead.js` com filtro de orçamento USD e destino `danielbgomes11@gmail.com` (Resend Free + fallback mailto/WhatsApp), substituir ferramentas pagas de analytics (ex.: Adspirer Pro) por Vercel Web Analytics Free + GA4 Data API gratuita via `google-credentials.json` + `scripts/seo-sync.mjs`, e restringir backlinks de rodapé exclusivamente aos domínios próprios autorizados (`jrmoveissobmedida.com.br` e `thaissasimitan.com.br`, excluindo PaceX).
- **Consequências:** Funil de conversão adaptado por geografia com custo operacional R$ 0,00 e telemetria auditável via CLI.

## ADR-007: Relatório Diário Automatizado de Desempenho via Vercel Schedules + Resend
- **Status:** Aceito e em Produção
- **Contexto:** Necessidade de acompanhar diariamente às 08:00 BRT a evolução de acessos, origens, buscas orgânicas, páginas PT/EN, geografia, funil de conversão e saúde técnica da Vitrine Web com custo R$ 0,00 e sem depender do computador local ligado.
- **Decisão:** Implementar coletor modular (`lib/daily-report/*`) integrado à função privada `api/schedules/daily-report.js` (`@vercel/schedules` `handleSchedule` + trigger `schedule/v1beta`) agendada em `vercel.json` como `daily-performance-report` (`45 7 * * *`, `America/Sao_Paulo`, absorvendo a janela de jitter de 15 min da Vercel Hobby). Autenticação Google via variável secreta `GOOGLE_SERVICE_ACCOUNT_B64` (nunca commitada), motor heurístico determinístico de recomendações, template minimalista na identidade Vitrine Web (`#F0F4F8`/`#FFFFFF`/`#0F172A`), Edição Especial às Segundas (7d vs 7d + 28d) e snapshot estruturado anexado em `.json` via Resend.
- **Consequências:** Relatório diário resiliente, 100% serverless e auditável (CLI local `npm run report:daily` + `vercel schedules invoke`), com histórico completo em JSON anexo no próprio e-mail para futuras análises de otimização.

## ADR-008: Persistent AppShell + Roteador SPA sobre SSG e Header Fixo Unificado PT/EN
- **Status:** Aceito
- **Contexto:** Anteriormente (ADR-004), cada clique entre rotas disparava um full page reload (MPA) com `<script blocking="render">` e `@view-transition`, causando mini loading e travamento na passagem entre páginas. Além disso, a Home PT (`/`) usava `Header.jsx`, enquanto as demais 35 rotas PT/EN usavam `SatelliteHeader.jsx` (com 7 abas em PT e 6 em EN).
- **Decisão:** Adotar um `AppShell` persistente (`src/components/AppShell.jsx`) coordenado por `NavigationContext` (`src/context/NavigationContext.jsx`) e metadados em `src/seo/navConfig.js` sobre o build SSG existente: (1) manter `Header`, `Background2D`, `CustomCursor` e `SmoothScrollProvider` sempre montados; (2) interceptar links internos e `popstate` via History API com deslize direcional GSAP (`forward`/`backward`/`locale`) e `clearProps: 'transform,opacity,willChange'` antes do `ScrollTrigger.refresh(true)` para preservar pins horizontais; (3) unificar o header em `SiteHeader.jsx` com 7 abas espelhadas PT ↔ EN (adicionando `Landing Pages` no EN), linha indicadora deslizante GSAP, breakpoint desktop a partir de `lg` (`1024px`) e menu mobile radial GSAP; (4) sincronizar `document.title`, `meta[name="description"]`, `canonical`, `html[lang]` e `page_view` no GA4 a cada troca de rota; (5) remover `blocking="render"` e `@view-transition` CSS.
- **Consequências:** Navegação instantânea sem reload HTML entre as 36 rotas, header fixo idêntico em PT e EN, preservação integral do HTML pré-renderizado (SSG) para Googlebot/LLMs e aprovação completa no `npm run seo:verify`.


## ADR-009: Anti-Canibalização `/en/insights`, CRO Equilibrado na Home/Blog e Qualidade de Tráfego no Relatório Diário
- **Status:** Aceito e em Produção (`ed14b4a`)
- **Contexto:** Na Semana 2 (`14/12–20/12`), identificamos três gargalos diretos: (1) o hub `/en/insights` canibalizou `/en/insights/why-hire-a-nearshore-software-team-in-brazil` nos EUA (`65` imp em `#80,8`), reduzindo impressões no cluster `nearshore`; (2) `0` conversões na semana, com a Home PT (`/`) sem formulário de briefing e artigos do Blog sem CTA intermediário após a tabela de preços; e (3) ruído de ~8 sessões `(direct)` com `0s` vindas de data centers EUA + dupla contagem de usuários por idioma (`localeSplit.users`) no Relatório Diário.
- **Decisão:** (1) Remover `"Nearshore"` do `<title>`, `description` e `<h1>` de `/en/insights`, adicionar suporte a `dateModified: post.updatedAt || post.publishedAt` no Schema `TechArticle`, expandir o guia dedicado para 5 seções e 5 FAQs estruturadas (`FAQPage`) e reforçar âncoras internas a partir de `/en` e `/en/custom-web-development` mantendo 36 rotas SSG; (2) Atualizar o CTA do Hero PT (`Falar no WhatsApp` + micro-prova técnica + atalho `#briefing`), incluir `<LeadBriefingSection locale="pt" />` antes do Footer na Home PT e inserir card CTA contextual imediatamente após `post.table` em `BlogPostPage.jsx` (PT e EN); (3) Corrigir `localeSplit.users` no coletor GA4 com consultas deduplicadas por filtro `pagePath`, destacar `Sessões Engajadas` no KPI/tabela semanal e adicionar alerta heurístico `QUALIDADE DE TRÁFEGO` (`botNoise7d`) preservando 100% os totais oficiais do GA4.
- **Consequências:** Separação clara de intenção entre hub e artigo Nearshore (revertendo canibalização), captura de leads tanto via WhatsApp quanto briefing escrito na Home e meio de funil do Blog, e leitura confiável de engajamento humano real no relatório diário.