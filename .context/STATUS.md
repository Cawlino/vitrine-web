# Status do Projeto (STATUS.md)

- **Última atualização:** 2026-12-04T16:30:00-03:00
- **Produção:** `https://agenciavitrineweb.com.br/` — 36 rotas SSG (20 PT + 16 EN), `hreflang`, `llms.txt`, `/api/lead` (Resend `sa-east-1` verificado), Cal.com (`https://cal.com/vitrine-web/discovery-call`), Vercel Analytics + Speed Insights, GA4 (`G-QMFT1BT6WC`, Property `567391074` lendo via terminal) e Schema.org `sameAs` conectado a LinkedIn + Clutch.co.

## Concluído · Expansão SEO/GEO & Conversão (R$ 0,00)

- **Site SSG & SEO/GEO:** 36 URLs pré-renderizadas + `404.html` + `sitemap.xml` (`hreflang`) + `llms.txt`/`llms-full.txt`. Lighthouse Mobile SEO **100/100** (`/` e `/en`).
- **Indexação:** Google Search Console (0 erros), Bing Webmaster Tools (`msvalidate.01` verificado + sitemap submetido, 0 erros) e **IndexNow (`HTTP 200`)** ativo para Bing e ChatGPT Search.
- **E-mail corporativo & Disparo `/api/lead`:** ImprovMX Free (`contact@agenciavitrineweb.com.br` + `*@` → `danielbgomes11@gmail.com`) + Resend Free (`sa-east-1`, **Verified** DKIM + SPF) + 7 registros DNS salvos no Registro.br e propagados. Teste real em produção retornou `HTTP 200` (`mode: "email_sent"`, ID `01a24264-a9d5-7abd-8dc0-919b2533a05f`).
- **Agenda Internacional & Analytics:** `VITE_BOOKING_URL=https://cal.com/vitrine-web/discovery-call` ativa no `/en/`; Vercel Web Analytics (`webAnalytics: true`), Speed Insights e **GA4 Data API (`567391074`) 100% funcionais via terminal (`npm run seo:sync`)**.
- **Perfis de Entidade & Backlinks White-Hat:**
  - LinkedIn Company Page publicada: `https://www.linkedin.com/company/agencia-vitrine-web/` (conectada no `sameAs` e rodapé).
  - Clutch.co (Free) criado e em revisão gratuita: `https://clutch.co/profile/vitrine-web` (conectado no `sameAs`).
  - Backlinks `dofollow` publicados e verificados em `jrmoveissobmedida.com.br` e `thaissasimitan.com.br` (PaceX excluída).

## Próximos Marcos

1. **16/12/2026:** rodar `npm run seo:sync` para consolidar a janela completa de 28 dias (`17/11–14/12`) comparando Search Console + GA4 por país (`BRA`, `PRT`, `USA`, `CAN`, `GBR`, `EU`) e avaliar os primeiros cliques nas 36 rotas.
2. **Opcional futuro:** publicar **Google Perfil da Empresa** (área de cobertura digital) e retomar o rascunho verificado do **ChatGPT Business Hub** (`bizprof_f43ebd1cfd0081a389c483d13e99c029`) quando houver MEI/CNPJ.
