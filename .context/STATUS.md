# Status do Projeto (STATUS.md)

- **Última atualização:** 2026-12-14T11:57:00-03:00
- **Produção:** `https://agenciavitrineweb.com.br/` — 36 rotas SSG (20 PT + 16 EN), `hreflang`, `llms.txt`, `/api/lead` (Resend `sa-east-1`), Cal.com, Vercel Analytics + Speed Insights, GA4 (`G-QMFT1BT6WC`, Property `567391074` com filtro de tráfego interno ativo), Relatório Diário Automatizado (`07:45` BRT -> Daniel + Natan, com PageSpeed Mobile ao vivo) e Header Fixo Unificado PT/EN + SPA Fluida sobre SSG.

## 📍 Ponto Exato de Parada / Onde Estamos

- **Auditoria Semana 1 e pacote completo de otimizações operacionais concluídos em 14/12/2026:**
  - Natan (`nfigueiredobalbo@gmail.com`) adicionado ao relatório diário (`REPORT_TO_EMAIL` + `mailer.js`).
  - 5 rotas prioritárias pendentes submetidas via **"Solicitar indexação"** no GSC + `npm run seo:sync` executado (IndexNow HTTP 200).
  - Filtro de tráfego interno GA4 (`Escritorio Vitrine Web Maringa`, IP `45.71.105.140`) criado e ativado.
  - `PageSpeed Insights API` ativada no GCP (`resolute-radar-471913-u1`), `PAGESPEED_API_KEY` restrita salva como Production Secret na Vercel, timeout PSI ajustado para `38s` (`collector.js`) e `SERVICE_PATH_HINTS` corrigido (`insights.js`) — validado ao vivo com **Performance Mobile 99/100, SEO 100/100, Acessibilidade 95/100, LCP 1.5s, CLS 0.011**.
  - Backlinks de rodapé verificados ao vivo (*dofollow*, HTTP 200) em `jrmoveissobmedida.com.br` e `thaissasimitan.com.br`.

## ✅ Tarefas Concluídas Recentemente

- **Semana 1 SEO/GEO (04/12–14/12):** 25/36 rotas indexadas (`69,4%`), +208,9% impressões 7d, EUA liderando com 110 impressões pós-deploy (`57,3%`), 12/12 envios de relatório diário com 0% erro.
- **Upgrade de Telemetria & Indexação (14/12):** 5 solicitações manuais no GSC, `seo:sync`, filtro interno GA4 ativo, `PAGESPEED_API_KEY` + timeout 38s, correção de slugs em `insights.js`, kit off-page Clutch/LinkedIn entregue.

## 🎯 Próxima Ação Imediata

1. **Esta semana (Off-page):** enviar convite de review no **Clutch.co** (`clutch.co/profile/vitrine-web`) para 2–3 clientes e publicar os posts no **LinkedIn** (EN + PT) linkando o guia nearshore e o guia de preço de landing page.
2. **15/01/2027 (30–45 dias pós-deploy):** revisão completa de CTR/títulos das páginas no Top 20 e avaliação de expansão de conteúdo no cluster `nearshore Brazil`.
