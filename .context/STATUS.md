# Status do Projeto (STATUS.md)

- **Última atualização:** 2026-12-04T13:20:00-03:00
- **Produção:** Expansão Nacional & Global SEO/GEO (36 rotas SSG PT+EN, `/api/lead`, `@vercel/analytics`, `@vercel/speed-insights`, `llms.txt`, `sitemap.xml` com `hreflang` e IndexNow) publicada em `04/12/2026` (`1a149fd`, deploy `dpl_AheTTaU4rYJpyXyumtxv7YL4FSSh`).

## Concluído · Expansão SEO/GEO Nacional + Global (R$ 0)

- **Arquitetura SSG (36 URLs indexáveis):** 20 rotas PT (`/`, 4 serviços incluindo novo `/automacao-e-agentes-de-ia`, 3 verticais de nicho, `/cases` + 6 cases, `/blog` + 4 guias) e 16 rotas EN (`/en`, 4 serviços *nearshore*, `/en/case-studies` + 6 cases, `/en/insights` + 3 guias em USD) + `404.html` real.
- **Verificação técnica:** `npm run lint` (0 erros), `npm run build` + `npm run seo:verify` (36/36 rotas aprovadas em HTML pré-renderizado, `h1` único, `hreflang` recíproco, JSON-LD válido e links internos íntegros). Produção verificada (HTTP 200 nas rotas, 404 real, 308 em `.vercel.app`, 200 JSON em `/api/lead`).
- **Indexação:** `sitemap.xml` aceito no Google Search Console (0 erros) e todas as 36 URLs aceitas via **IndexNow (HTTP 202)** para Bing e ChatGPT Search.
- **Conversão & Backlinks autorizados:** `LEAD_TO_EMAIL=danielbgomes11@gmail.com` configurado na Vercel; backlinks `dofollow` editoriais publicados e verificados em `jrmoveissobmedida.com.br` e `thaissasimitan.com.br` (PaceX excluída conforme orientação).

## Em andamento · Painéis Gratuitos Off-Site & Medição

- **Próxima ação (painéis web gratuitos restantes):**
  1. ~~Vercel Web Analytics & Speed Insights (`portfolio-prototype`).~~ **Concluído em 04/12 (`webAnalytics: true`).**
  2. ~~GA4 (`G-QMFT1BT6WC`, Property `567391074`, `VITE_GA4_ID` em produção + GA4 Data API ativada no GCP).~~ **Resta 1 clique no Chrome normal:** adicionar `vitrine-seo-bot@resolute-radar-471913-u1.iam.gserviceaccount.com` como Leitor em `analytics.google.com`.
  3. ~~Bing Webmaster Tools (`msvalidate.01` publicado no deploy `dpl_3VhwNszRU5yHTrgdK6BZTtKeMKwW`, domínio verificado e `sitemap.xml` aceito com 0 erros + IndexNow HTTP 202).~~ **Concluído em 04/12.**
  4. **Pendentes para próxima rodada no navegador:** ImprovMX Free + Resend Free (`contact@agenciavitrineweb.com.br` → `danielbgomes11@gmail.com` + `RESEND_API_KEY` na Vercel via DNS no Registro.br), Cal.com Free (`VITE_BOOKING_URL`), finalizar publicação no ChatGPT Business Hub, Google Perfil da Empresa (área de cobertura) e LinkedIn/Clutch.
- **Marco de acompanhamento SEO:** consolidar comparação de 28 dias (`19/10–15/11` vs. `17/11–14/12`) a partir de `16/12/2026` via `npm run seo:sync`.
