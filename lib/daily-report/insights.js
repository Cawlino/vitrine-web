const SERVICE_PATH_HINTS = [
  '/criacao-de-landing-page',
  '/desenvolvimento-de-sistemas-web',
  '/sistema-erp-sob-medida',
  '/automacao-e-agentes-de-ia',
  '/en/custom-web-development',
  '/en/high-conversion-landing-pages',
  '/en/custom-erp-software',
  '/en/ai-agents-and-automation',
];

const PRIORITY_ORDER = {
  critical: 0,
  opportunity: 1,
  positive: 2,
  info: 3,
};

/**
 * Deterministic heuristic engine that inspects GA4, GSC, and Technical Health data
 * to generate actionable daily alerts and optimization recommendations.
 */
export function generateInsights(report) {
  const insights = [];
  const { ga4, gsc, health, meta } = report;

  const push = (priority, tag, title, detail, action = null) => {
    insights.push({ priority, tag, title, detail, action });
  };

  // 1. Technical health & API errors
  if (health) {
    const failed = (health.endpoints || []).filter((e) => !e.ok);
    if (failed.length > 0) {
      push(
        'critical',
        'UPTIME',
        `${failed.length} rota(s) falharam na verificação HTTP`,
        failed.map((f) => `${f.label}: ${f.error || `HTTP ${f.status}`}`).join(' · '),
        'Verifique imediatamente os logs de runtime na Vercel e o status do domínio.'
      );
    } else if (health.avgTtfbMs > 1200) {
      push(
        'opportunity',
        'PERFORMANCE',
        `TTFB médio elevado (${health.avgTtfbMs}ms)`,
        'O tempo de resposta das rotas principais ficou acima de 1,2s na checagem de hoje.',
        'Confira cache de CDN e headers Cache-Control em vercel.json.'
      );
    }

    const psi = health.pageSpeedMobile;
    if (psi?.available && psi.performance != null && psi.performance < 75) {
      push(
        'opportunity',
        'CORE WEB VITALS',
        `Performance Mobile em ${psi.performance}/100 (LCP ${psi.lcp || '—'})`,
        'Pontuação abaixo de 75 no PageSpeed Mobile pode reduzir conversões e ranqueamento.',
        'Revise scripts de terceiros, peso de imagens hero e carregamento do canvas/Three.js.'
      );
    }
  }

  // Sitemap errors in GSC
  if (gsc?.sitemaps?.length) {
    const brokenSitemaps = gsc.sitemaps.filter((s) => s.errors > 0);
    if (brokenSitemaps.length > 0) {
      push(
        'critical',
        'INDEXAÇÃO',
        'Sitemap com erros no Google Search Console',
        brokenSitemaps.map((s) => `${s.path} (${s.errors} erros)`).join(' · '),
        'Rode `npm run seo:verify` e valide as URLs no Search Console.'
      );
    }
  }

  if (meta?.errors?.length > 0) {
    push(
      'info',
      'COLETA',
      `${meta.errors.length} consulta(s) de API retornaram aviso`,
      meta.errors
        .slice(0, 3)
        .map((e) => `${e.source}: ${e.message}`)
        .join(' | '),
      'Os demais blocos do relatório foram gerados normalmente.'
    );
  }

  // 2. GA4 traffic & anomaly detection
  if (ga4) {
    const y = ga4.overview.yesterday;
    const avg7 = ga4.overview.avg7Daily;
    const d = ga4.overview.deltas;

    if (y.sessions === 0 && ga4.overview.last7.sessions === 0) {
      push(
        'info',
        'MONITORAMENTO',
        'GA4 em fase inicial / sem sessões registradas ontem',
        'O coletor GA4 respondeu normalmente (0 erros), mas ainda não houve sessões fechadas na janela de ontem.',
        'Confirme o tráfego inicial no Tempo Real do GA4 após acessos orgânicos ou compartilhamentos no LinkedIn/WhatsApp.'
      );
    } else {
      if (avg7.sessions >= 5 && d.sessionsVsAvg7 !== null) {
        if (d.sessionsVsAvg7 <= -40) {
          push(
            'critical',
            'QUEDA DE TRÁFEGO',
            `Sessões caíram ${Math.abs(d.sessionsVsAvg7)}% vs média dos últimos 7d`,
            `Ontem: ${y.sessions} sessões (média 7d: ${avg7.sessions}/dia).`,
            'Verifique se houve queda de canal específico (Orgânico vs Social/Direto) ou erro de rastreamento.'
          );
        } else if (d.sessionsVsAvg7 >= 50) {
          push(
            'positive',
            'PICO DE TRÁFEGO',
            `Sessões cresceram +${d.sessionsVsAvg7}% vs média dos últimos 7d`,
            `Ontem: ${y.sessions} sessões e ${y.totalUsers} usuários (média 7d: ${avg7.sessions}/dia).`,
            'Identifique nos blocos de Origens e Páginas qual conteúdo ou post puxou o pico para replicar.'
          );
        }
      }

      // Conversion celebration or CRO opportunity
      const convY = ga4.conversions.yesterday;
      const conv7 = ga4.conversions.last7;
      if (convY.totalConversions > 0) {
        const breakdown = Object.entries(convY.byName)
          .filter(([k, v]) => k !== 'language_switch' && v.count > 0)
          .map(([k, v]) => `${k}: ${v.count}`)
          .join(', ');
        push(
          'positive',
          'CONVERSÃO',
          `${convY.totalConversions} ação(ões) de conversão registradas ontem (${convY.conversionRatePct}%)`,
          `Detalhamento: ${breakdown}.`,
          'Confira o bloco de Funil para ver exatamente qual página e canal geraram esses leads.'
        );
      } else {
        const serviceTraffic7d = (ga4.behavior.pages7d || [])
          .filter((p) => SERVICE_PATH_HINTS.some((s) => p.path.startsWith(s)))
          .reduce((acc, p) => acc + p.views, 0);
        if (serviceTraffic7d >= 15 && conv7.totalConversions === 0) {
          push(
            'opportunity',
            'CRO',
            `${serviceTraffic7d} visualizações em páginas de serviço (7d) sem conversão`,
            'Visitantes estão chegando às páginas comerciais, mas ainda não clicaram em WhatsApp, Cal.com ou formulário.',
            'Teste reforçar o CTA na primeira dobra, prova social (cases) e tempo de resposta no formulário.'
          );
        }
      }

      // Mobile vs Desktop engagement gap
      const devices7 = ga4.behavior.devices7d || [];
      const totalDevSessions = devices7.reduce((s, r) => s + r.sessions, 0);
      const mobile = devices7.find((r) => r.device.toLowerCase() === 'mobile');
      const desktop = devices7.find((r) => r.device.toLowerCase() === 'desktop');
      if (
        totalDevSessions >= 10 &&
        mobile &&
        desktop &&
        mobile.sessions / totalDevSessions >= 0.55 &&
        desktop.engagementRate - mobile.engagementRate >= 15
      ) {
        push(
          'opportunity',
          'UX MOBILE',
          `Mobile concentra ${Math.round((mobile.sessions / totalDevSessions) * 100)}% das sessões com menor engajamento`,
          `Engajamento Mobile: ${mobile.engagementRate}% vs Desktop: ${desktop.engagementRate}%.`,
          'Revise a primeira dobra mobile, velocidade de carregamento e visibilidade do botão de WhatsApp/Briefing.'
        );
      }

      // AI Search Radar
      const aiHits = ga4.acquisition.aiRadar7d || [];
      if (aiHits.length > 0) {
        const totalAi = aiHits.reduce((s, r) => s + r.sessions, 0);
        push(
          'positive',
          'RADAR DE IA (GEO)',
          `${totalAi} sessão(ões) vieram de mecanismos de IA nos últimos 7 dias`,
          aiHits.map((a) => `${a.platform} (${a.sessions})`).join(' · '),
          'Sua estratégia de llms.txt + SSG já está trazendo visitantes de buscas por IA — mantenha os cases e FAQs atualizados.'
        );
      }

      // US datacenter / bot noise quality alert
      const botNoise = ga4.overview.botNoise7d;
      if (botNoise && botNoise.suspectedBotSessions >= 4 && botNoise.sharePct >= 25) {
        const cityList = (botNoise.cities || [])
          .slice(0, 4)
          .map((c) => `${c.city} (${c.sessions})`)
          .join(', ');
        push(
          'info',
          'QUALIDADE DE TRÁFEGO',
          `${botNoise.suspectedBotSessions} de ${botNoise.totalSessions} sessões (7d) têm padrão de bot/data center (${botNoise.sharePct}%)`,
          `Sessões (direct) com 0 engajamento concentradas em: ${cityList || 'data centers EUA / origem não identificada'}. Sessões engajadas reais nos últimos 7d: ${ga4.overview.last7.engagedSessions}.`,
          'Use "Sessões Engajadas" como referência de tração humana real nos comparativos semanais.'
        );
      }

      // International /en/ traction
      const enShare = ga4.behavior.localeSplit7d?.en;
      if (enShare && enShare.views > 0) {
        push(
          'info',
          'INTERNACIONAL (/EN)',
          `Rotas em inglês somaram ${enShare.views} visualizações nos últimos 7 dias (${enShare.sharePct}%)`,
          `${enShare.users} usuário(s) acessaram páginas internacionais.`,
          'Acompanhe se há cliques em Cal.com (`schedule_call_click`) e envios no formulário USD.'
        );
      }
    }
  }

  // 3. Google Search Console SEO insights
  if (gsc) {
    if (gsc.quickWins7d?.length > 0) {
      const topWin = gsc.quickWins7d[0];
      push(
        'opportunity',
        'SEO QUICK WIN',
        `Oportunidade rápida em "${topWin.query}" (Pos. ${topWin.position})`,
        `${topWin.impressions} impressões nos últimos 7d com CTR de ${topWin.ctr}% (${topWin.clicks} cliques).`,
        'Ajuste <title>, meta description e H1 da página correspondente para aumentar o CTR e empurrar para o Top 3.'
      );
    } else {
      const pageWin = (gsc.pages7d || []).find(
        (p) => p.position >= 4 && p.position <= 20 && p.impressions >= 5 && p.clicks === 0
      );
      if (pageWin) {
        push(
          'opportunity',
          'SEO QUICK WIN',
          `Página "${pageWin.path}" na pos. #${pageWin.position} com ${pageWin.impressions} impressões e 0 cliques (7d)`,
          'Ela já está na página 1–2 do Google, muito perto de começar a gerar cliques orgânicos.',
          'Reforce o título SEO (benefício + prova social), meta description com CTA claro e links internos apontando para essa rota.'
        );
      }
    }

    if (gsc.newQueries7d?.length > 0) {
      const topNew = gsc.newQueries7d
        .slice(0, 3)
        .map((q) => `"${q.query}"`)
        .join(', ');
      push(
        'positive',
        'NOVAS BUSCAS',
        `${gsc.newQueries7d.length} nova(s) palavra-chave apareceram no Google nos últimos 7d`,
        `Destaques: ${topNew}.`,
        'Avalie se vale criar ou reforçar seções/FAQs respondendo diretamente a esses termos.'
      );
    }

    if (gsc.last7.impressions > 0 && gsc.deltas.impressions7dVsPrev7d !== null) {
      if (gsc.deltas.impressions7dVsPrev7d >= 25) {
        push(
          'positive',
          'CRESCIMENTO ORGÂNICO',
          `Impressões no Google subiram +${gsc.deltas.impressions7dVsPrev7d}% (7d vs 7d anteriores)`,
          `${gsc.last7.impressions} impressões e ${gsc.last7.clicks} cliques nos últimos 7 dias (posição média ${gsc.last7.position}).`,
          'Sinal claro de avanço na indexação das 36 rotas SSG — continue construindo sinais de entidade e backlinks.'
        );
      } else if (gsc.prev7.impressions >= 30 && gsc.deltas.impressions7dVsPrev7d <= -30) {
        push(
          'opportunity',
          'QUEDA ORGÂNICA',
          `Impressões no Google caíram ${Math.abs(gsc.deltas.impressions7dVsPrev7d)}% (7d vs 7d anteriores)`,
          `De ${gsc.prev7.impressions} para ${gsc.last7.impressions} impressões.`,
          'Verifique no Search Console se alguma página chave perdeu posição ou teve alteração de indexação.'
        );
      }
    }

    // High impressions but low position (building authority phase)
    const highPosCommercial = (gsc.queries7d || []).filter(
      (q) => q.position > 20 && q.impressions >= 2 && !q.query.toLowerCase().includes('vitrine')
    );
    if (highPosCommercial.length > 0 && gsc.quickWins7d.length === 0) {
      const sample = highPosCommercial
        .slice(0, 3)
        .map((q) => `"${q.query}" (pos. ${q.position})`)
        .join(', ');
      push(
        'opportunity',
        'RANQUEAMENTO COMERCIAL',
        'Termos comerciais já aparecendo no Google — hora de ganhar posições',
        `Detectados em 7d: ${sample}.`,
        'Reforce links internos para as páginas de serviço, publique novos artigos no blog e some backlinks/citações de marca.'
      );
    }
  }

  // Ensure at least one constructive insight exists
  if (insights.length === 0) {
    push(
      'info',
      'STATUS GERAL',
      'Operação estável e monitoramento 100% ativo',
      'Todos os coletores e rotas responderam normalmente sem anomalias críticas.',
      'Continue acompanhando a evolução semanal de cliques, impressões e sessões.'
    );
  }

  insights.sort((a, b) => (PRIORITY_ORDER[a.priority] ?? 9) - (PRIORITY_ORDER[b.priority] ?? 9));
  return insights.slice(0, 6);
}
