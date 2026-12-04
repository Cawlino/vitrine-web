# Registro de Decisões Arquiteturais (ADRs)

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
