# Status do Projeto (STATUS.md)

- **Última atualização:** 2026-12-04T15:58:00-03:00
- **Produção:** `https://agenciavitrineweb.com.br/` — 36 rotas SSG (20 PT + 16 EN), `hreflang`, `llms.txt`, `/api/lead` (Resend São Paulo verificado), Cal.com (`https://cal.com/vitrine-web/discovery-call`), Vercel Analytics + Speed Insights e GA4 (`G-QMFT1BT6WC`). Deploy `dpl_Fb5fvfN6iF5tBZKUxYjyg98Z1nU7`.

## Concluído · Expansão SEO/GEO & Conversão (R$ 0,00)

- **Site SSG & SEO/GEO:** 36 URLs pré-renderizadas + `404.html` + `sitemap.xml` (`hreflang`) + `llms.txt`/`llms-full.txt`. Lighthouse Mobile SEO **100/100** (`/` e `/en`).
- **Indexação:** Google Search Console (0 erros), Bing Webmaster Tools (`msvalidate.01` verificado + sitemap submetido, 0 erros) e **IndexNow (HTTP 202)** ativo para Bing e ChatGPT Search.
- **E-mail corporativo & Disparo `/api/lead`:** ImprovMX Free (`contact@agenciavitrineweb.com.br` + `*@` → `danielbgomes11@gmail.com`) + Resend Free (`sa-east-1`, **Verified** DKIM + SPF) + 7 registros DNS salvos no Registro.br e propagados. Teste real ponta a ponta em produção retornou `HTTP 200` (`mode: "email_sent"`, ID `01a24264-a9d5-7abd-8dc0-919b2533a05f`).
- **Agenda Internacional & Analytics:** `VITE_BOOKING_URL=https://cal.com/vitrine-web/discovery-call` ativa no `/en/`; Vercel Web Analytics (`webAnalytics: true`), Speed Insights e GA4 (`G-QMFT1BT6WC`, Property `567391074`, GA4 Data API ativada no GCP) ativos em produção.
- **Backlinks white-hat autorizados:** publicados e verificados em `jrmoveissobmedida.com.br` e `thaissasimitan.com.br` (PaceX excluída).

## Pendentes (Ações Humanas / Próxima Rodada Gratuita)

1. **ChatGPT Business Hub (`bizprof_f43ebd1cfd0081a389c483d13e99c029`):** em `RASCUNHO` (domínio verificado; 0 menções/cliques). Clicar em **Verificar novamente** para concluir KYC com documento + selfie na Persona e liberar edição/publicação.
2. **GA4 via terminal (1 clique no Chrome normal):** em `https://analytics.google.com/analytics/web/#/a418652616p567391074/admin` → **Gerenciamento de acesso à propriedade** → adicionar `vitrine-seo-bot@resolute-radar-471913-u1.iam.gserviceaccount.com` como **Leitor**.
3. **Perfis externos opcionais (R$ 0):** Google Perfil da Empresa (área de cobertura digital), LinkedIn Company Page e perfil orgânico básico na Clutch.co.
4. **Marco SEO:** em `16/12/2026`, rodar `npm run seo:sync` para consolidar a janela de 28 dias (`17/11–14/12`) e acompanhar tração das 36 novas rotas PT/EN.
