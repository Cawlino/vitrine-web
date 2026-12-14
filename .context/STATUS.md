# Status do Projeto (STATUS.md)

- **Última atualização:** 2026-12-14T11:37:00-03:00
- **Produção:** `https://agenciavitrineweb.com.br/` — 36 rotas SSG (20 PT + 16 EN), `hreflang`, `llms.txt`, `/api/lead` (Resend `sa-east-1`), Cal.com, Vercel Analytics + Speed Insights, GA4 (`G-QMFT1BT6WC`, Property `567391074`), Relatório Diário Automatizado (`07:45` BRT -> Daniel + Natan) e Header Fixo Unificado PT/EN + SPA Fluida sobre SSG.

## 📍 Ponto Exato de Parada / Onde Estamos

- **Auditoria completa da 1ª semana (04/12–14/12/2026) concluída** com dados ao vivo da GSC API (incluindo URL Inspection nas 36 rotas), GA4 Data API e histórico de execuções Vercel Schedules.
- **Natan (`nfigueredobalbo@gmail.com`) adicionado** à lista de destinatários do relatório diário em produção (`REPORT_TO_EMAIL` na Vercel + `DEFAULT_TO_EMAIL` em `lib/daily-report/mailer.js`).

## ✅ Tarefas Concluídas Recentemente

- **Adição de destinatário no Relatório Diário (14/12):**
  - `REPORT_TO_EMAIL` (Vercel Production Secret) e `DEFAULT_TO_EMAIL` (`lib/daily-report/mailer.js`) atualizados para `danielbgomes11@gmail.com,nfigueredobalbo@gmail.com` (corrigida grafia do e-mail do Natan).
- **Auditoria Semana 1 SEO/GEO & Gringa (14/12):**
  - **Vercel Schedules (`daily-performance-report`):** 12/12 execuções com sucesso (0% erro, 3,86s média, 10 envios diários consecutivos às `07:57:48` BRT).
  - **Indexação (URL Inspection API):** 25/36 rotas indexadas (`69,4%` — 16/20 PT e 9/16 EN), 7 detectadas em fila, 4 não reconhecidas ainda.
  - **GSC:** 173 impressões (+208,9% vs 7d ant.) e 4 cliques (+100%) em 7d; **EUA liderando** pós-deploy com 110 impressões (`57,3%`), puxadas por `/en/insights/why-hire-a-nearshore-software-team-in-brazil`.
  - **Gaps identificados (não-bloqueantes):** cota pública PSI sem `PAGESPEED_API_KEY`; 4 slugs antigos em `SERVICE_PATH_HINTS` (`lib/daily-report/insights.js`); filtro de tráfego interno (Maringá) pendente no GA4.

## 🎯 Próxima Ação Imediata

1. **14–16/12/2026:** Solicitar indexação manual no GSC para as 5 rotas prioritárias pendentes (`/cases/adventista-play`, `/en/high-conversion-landing-pages`, `/en/custom-erp-software`, `/en/insights`, `/sites-para-clinicas-e-medicos`) e rodar `npm run seo:sync` em 16/12.
2. **Opcional (telemetria):** Cadastrar `PAGESPEED_API_KEY` gratuita na Vercel, corrigir os 4 slugs em `lib/daily-report/insights.js` e excluir tráfego interno no GA4.
3. **15/01/2027:** Revisão de 30–45 dias para otimização de CTR/titles e expansão off-page (Clutch + LinkedIn + backlinks).
