# Status do Projeto (STATUS.md)

- **Última atualização:** 2026-12-08T11:17:33-03:00
- **Produção:** `https://agenciavitrineweb.com.br/` — 36 rotas SSG (20 PT + 16 EN), `hreflang`, `llms.txt`, `/api/lead` (Resend `sa-east-1`), Cal.com, Vercel Analytics + Speed Insights, GA4 (`G-QMFT1BT6WC`, Property `567391074`), Relatório Diário Automatizado às 08:00 BRT e **Header Fixo Unificado PT/EN + Navegação SPA Fluida sobre SSG**.

## 📍 Ponto Exato de Parada / Onde Estamos

- Publicação na branch `main` / produção Vercel do **Header Fixo Unificado PT/EN (`SiteHeader`)** e da **navegação SPA fluida por deslize direcional sobre as 36 rotas SSG**.

## ✅ Tarefas Concluídas Recentemente

- **Header Fixo Unificado PT/EN (`src/components/SiteHeader.jsx`):**
  - Padrão único em todas as 36 rotas (incluindo `/` e `/en`), com logo sem blend (`z-[49]`) + camada `mix-blend-difference`, 7 abas espelhadas (`Início · Sites & LPs · Sistemas · ERPs · IA · Cases · Blog` ↔ `Home · Landing Pages · Web & SaaS · ERP · AI Agents · Cases · Insights`), linha indicadora deslizante via GSAP, suporte a notebooks (`lg` >= 1024px) e menu mobile radial GSAP.
- **Navegação SPA Fluida sobre SSG (`AppShell` + `NavigationContext`):**
  - Interceptação de links internos + `popstate` sem recarregamento HTML (`0` reloads), mantendo header, `Background2D`, `CustomCursor` e `SmoothScrollProvider` montados.
  - Deslize direcional inteligente (`forward`/`backward`/`locale`) com `clearProps: 'transform,opacity,willChange'` + `ScrollTrigger.refresh(true)`, preservando os pins horizontais na Home `/` e sincronizando `<title>`, `canonical`, `html[lang]` e `page_view` no GA4.
  - Removido `blocking="render"` (`index.html`, `vite.config.js`) e `@view-transition` (`src/index.css`).
- **Validações executadas:** `npm run lint` (0 erros), `npm run build` (36 rotas SSG + `404.html`), `npm run seo:verify` (36/36 aprovadas) e Playwright em `1440px`, `1024px` e `390px`.
- **Relatório Diário Automatizado & SEO/GEO:** Operacionais em produção (Vercel Schedules + Resend + 36 URLs indexáveis).

## 🎯 Próxima Ação Imediata

1. **16/12/2026:** rodar `npm run seo:sync` para consolidar a janela completa de 28 dias (`17/11–14/12`) e avaliar evolução nas 36 rotas.
