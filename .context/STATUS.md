# Status do Projeto (STATUS.md)

- **Última atualização:** 2026-12-04T18:59:00-03:00
- **Produção:** `https://agenciavitrineweb.com.br/` — 36 rotas SSG (20 PT + 16 EN), `hreflang`, `llms.txt`, `/api/lead` (Resend `sa-east-1` verificado), Cal.com (`https://cal.com/vitrine-web/discovery-call`), Vercel Analytics + Speed Insights, GA4 (`G-QMFT1BT6WC`, Property `567391074`), Schema.org `sameAs` (LinkedIn + Clutch.co) e **Relatório Diário Automatizado às 08:00 BRT via Vercel Schedules**.

## Concluído · Expansão SEO/GEO, Conversão & Relatório Diário (R$ 0,00)

- **Relatório Diário Automatizado (Vercel Schedules + Resend):**
  - Schedule estático `daily-performance-report` (`sch_01M91CKZVGRR6X2F3FZTPSGHKF`) **ativo** em produção (`45 7 * * *`, `America/Sao_Paulo`) apontando para função privada `api/schedules/daily-report.js` (`handleSchedule` + `schedule/v1beta`).
  - Coleta paralela com limitador de concorrência GA4 (`max 6` simultâneas): GA4 (`567391074`, D-1 vs D-2 e média 7d), Google Search Console (`dataState: "all"` último dia + 7d vs 7d + novas queries + quick wins + sitemaps), Health Check HTTP/TTFB + PageSpeed Mobile (fallback gracioso).
  - Motor heurístico determinístico + e-mail minimalista Vitrine Web (`#F0F4F8`/`#FFFFFF`/`#0F172A`) com ícone `i` e legendas explicativas em cada KPI e bloco + Edição Especial às Segundas (7d vs 7d + 28d) + anexo JSON estruturado (`vitrine-web-report-YYYY-MM-DD.json`) + CLI local (`npm run report:daily`).
  - Variáveis `GOOGLE_SERVICE_ACCOUNT_B64` e `REPORT_TO_EMAIL` salvas como *Secret* em produção; GitHub (`main`), Vercel e máquina local sincronizados.
- **Site SSG & SEO/GEO:** 36 URLs pré-renderizadas + `404.html` + `sitemap.xml` (`hreflang`) + `llms.txt`/`llms-full.txt`. Lighthouse Mobile SEO **100/100** (`/` e `/en`).
- **Indexação & Entidade:** GSC (0 erros), Bing Webmaster Tools + IndexNow (`HTTP 200`), LinkedIn Company Page, Clutch.co e backlinks `dofollow` (`jrmoveissobmedida.com.br`, `thaissasimitan.com.br`).
- **E-mail corporativo & `/api/lead`:** ImprovMX Free + Resend Free (`sa-east-1`, Verified DKIM + SPF).

## Próximos Marcos

1. **Amanhã às 08:00 BRT (05/12/2026):** validar o recebimento automático do primeiro disparo agendado (já com os primeiros dados de GA4 de `04/12`).
2. **16/12/2026:** rodar `npm run seo:sync` para consolidar a janela completa de 28 dias (`17/11–14/12`) e avaliar evolução nas 36 rotas.
