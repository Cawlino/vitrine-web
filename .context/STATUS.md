---
project: "portfolio-prototype"
type: status
status: active
updated: "2026-12-21"
tags:
  - upm
  - status
---

# Status do Projeto (STATUS.md)

- **Última atualização:** 2026-12-21T10:21:00-03:00
- **Produção:** `https://agenciavitrineweb.com.br/` — commit `ed14b4a` live (`HTTP 200`, 36 rotas SSG PT/EN, `hreflang`, `llms.txt`, `/api/lead`, Cal.com, GA4 `567391074` com filtro interno, Relatório Diário com `Sessões Engajadas`, fix `localeSplit.users` e alerta `QUALIDADE DE TRÁFEGO`).

## 📍 Ponto Exato de Parada / Onde Estamos

- **Todos os 5 Pilares do Sprint Semanal (`21/12–27/12`) concluídos e verificados:**
  - **Pilar 1 (SEO Nearshore):** `/en/insights` desotimizado + guia `why-hire-a-nearshore-software-team-in-brazil` expandido (5 seções + 5 FAQs `FAQPage` + `dateModified: 2026-12-21`) + links internos em `/en` e `/en/custom-web-development`.
  - **Pilar 2 (CRO):** Hero PT (`Falar no WhatsApp`, `#briefing`, micro-prova), `<LeadBriefingSection locale="pt" />` na Home `/` e CTA contextual pós-tabela em `BlogPostPage.jsx` (PT/EN).
  - **Pilar 3 (Relatório Diário):** `localeSplit.users` deduplicado, `Sessões Engajadas (GA4)` em destaque e alerta `QUALIDADE DE TRÁFEGO` (`botNoise7d`, preservando totais oficiais do GA4).
  - **Pilar 4 (Indexação):** `npm run seo:sync` (`IndexNow HTTP 200`, Sitemap `0` erros) + **`8/8` URLs solicitadas no GSC** (6 pendentes + 2 re-crawls EN).
  - **Pilar 5 (LinkedIn & Buffer):** 2 comentários pendentes da Semana 1 publicados (`HTTP 201`) + **3 posts da Semana 2 agendados no Buffer** (`Ter 22/12 08:30`, `Qua 23/12 10:30`, `Seg 28/12 09:00`) + `first_comments_log.json` atualizado + bug de header `Content-Type` corrigido na automação `vitrine-linkedin-first-comment`.

## ✅ Tarefas Concluídas Recentemente

- **Deploy Sprint Semanal (`ed14b4a`):** `npm run lint` (`0` erros), `npm run build` (`36` SSG), `npm run seo:verify` (`36/36`), dry-run do Relatório Diário (`0` erros API, `8/22` bots detectados), Playwright `1440px`/`390px` validado e HTTP `200` em produção.
- **GSC & IndexNow (`21/12`):** IndexNow `HTTP 200` + `8/8` solicitações manuais no Search Console.
- **LinkedIn S1–S3 100% Limpo e Sem Conflitos (`21/12`):** 2 comentários duplicados em `piloto3`/`piloto2` removidos via API (`HTTP 204`, `total: 1` verificado). Fila do Buffer (`Queue 5`, `America/Sao_Paulo`) redistribuída sem colisões: **Ter `22/12 08:30`** Carrossel IA PT (Daniel), **Qua `23/12 10:30`** Infográfico ERP TCO EN (Vitrine Web), **Seg `28/12 09:00`** Checklist LP 2027 PT (Vitrine Web), **Ter `29/12 08:30`** Case SSG/99 PSI PT (Daniel) e **Qua `30/12 10:30`** Q1 2027 Nearshore EN (Vitrine Web). `first_comments_log.json` sincronizado (8 itens).

## 🎯 Próxima Ação Imediata

1. **Off-page:** enviar convite de review no **Clutch.co** (`clutch.co/profile/vitrine-web`) para 2–3 clientes.
2. **Acompanhar Semanas 2–3 LinkedIn (`22/12`–`30/12`):** automação `vitrine-linkedin-first-comment` (`33 8-18 * * 1-5`) comentará 100% via API oficial do LinkedIn após cada publicação.
2. **Acompanhar Semana 2 LinkedIn (`22/12`, `23/12`, `28/12`):** automação `vitrine-linkedin-first-comment` (`33 8-18 * * 1-5`) publicará os 1ºs comentários automaticamente após cada post.
3. **28/12/2026 & 15/01/2027:** conferir reversão da canibalização `/en/insights` → artigo `nearshore`, avanço `30/36 → 36/36` indexadas e primeiras conversões via novos CTAs.

---
- **Navegação:** [[MEMORY]] · [[DECISIONS]] · [[AGENTS]] · [[README]]
