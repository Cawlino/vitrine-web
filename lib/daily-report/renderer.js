import { formatBrFull, formatBrShort } from './dates.js';

const COUNTRY_NAMES_PT = {
  BRA: 'Brasil',
  USA: 'Estados Unidos',
  PRT: 'Portugal',
  CAN: 'Canadá',
  GBR: 'Reino Unido',
  DEU: 'Alemanha',
  FRA: 'França',
  ESP: 'Espanha',
  NLD: 'Holanda',
  IRL: 'Irlanda',
  ARG: 'Argentina',
  MEX: 'México',
  IND: 'Índia',
};

const EVENT_LABELS = {
  lead_form_submit: 'Formulário de Lead',
  whatsapp_click: 'Cliques WhatsApp',
  schedule_call_click: 'Agendamentos Cal.com',
  email_click: 'Cliques E-mail',
  language_switch: 'Troca PT ↔ EN',
};

function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function fmtInt(n) {
  return new Intl.NumberFormat('pt-BR').format(Math.round(Number(n) || 0));
}

function fmtDec(n, digits = 1) {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(Number(n) || 0);
}

function fmtDuration(seconds) {
  const s = Math.max(0, Math.round(Number(seconds) || 0));
  if (s < 60) return `${s}s`;
  const min = Math.floor(s / 60);
  const rem = s % 60;
  return `${min}m ${String(rem).padStart(2, '0')}s`;
}

function deltaBadge(deltaPct, label = '') {
  if (deltaPct === null || deltaPct === undefined) return '';
  const suffix = label ? ` ${esc(label)}` : '';
  if (deltaPct > 0) {
    return `<span style="display:inline-block;padding:2px 7px;border-radius:999px;background:#ECFDF5;color:#059669;font-size:11px;font-weight:600;line-height:1.4;">▲ +${fmtDec(deltaPct, 1)}%${suffix}</span>`;
  }
  if (deltaPct < 0) {
    return `<span style="display:inline-block;padding:2px 7px;border-radius:999px;background:#FEF2F2;color:#DC2626;font-size:11px;font-weight:600;line-height:1.4;">▼ ${fmtDec(deltaPct, 1)}%${suffix}</span>`;
  }
  return `<span style="display:inline-block;padding:2px 7px;border-radius:999px;background:#F1F5F9;color:#64748B;font-size:11px;font-weight:600;line-height:1.4;">• 0%${suffix}</span>`;
}

function progressBar(pct, color = '#1E293B') {
  const clamped = Math.max(2, Math.min(100, Math.round(Number(pct) || 0)));
  return `<div style="width:100%;height:5px;background:#E2E8F0;border-radius:999px;overflow:hidden;margin-top:5px;"><div style="width:${clamped}%;height:5px;background:${color};border-radius:999px;"></div></div>`;
}

function infoNote(text, { compact = false, topDivider = false } = {}) {
  if (!text) return '';
  const fontSize = compact ? '10.5px' : '11.5px';
  const iconSize = compact ? '13px' : '14px';
  const iconFont = compact ? '8.5px' : '9px';
  const wrapperStyle = topDivider
    ? 'margin-top:9px;padding-top:7px;border-top:1px solid #E2E8F0;'
    : compact
      ? 'margin:4px 0 8px;'
      : 'margin:0 0 14px;padding:8px 11px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:9px;';

  return `
    <div style="${wrapperStyle}" title="${esc(text)}">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
        <tr>
          <td width="19" style="vertical-align:top;padding-top:1px;">
            <span style="display:inline-block;width:${iconSize};height:${iconSize};line-height:${iconSize};text-align:center;border-radius:999px;background:#E2E8F0;color:#475569;font-size:${iconFont};font-weight:800;font-family:Georgia,serif;">i</span>
          </td>
          <td style="font-size:${fontSize};color:#64748B;line-height:1.45;vertical-align:top;">${esc(text)}</td>
        </tr>
      </table>
    </div>
  `;
}

function cardOpen(kicker, title, badge = '', infoText = '') {
  return `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:14px;margin-bottom:16px;border-collapse:separate;">
      <tr>
        <td style="padding:22px 24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:${infoText ? '10px' : '16px'};">
            <tr>
              <td style="vertical-align:top;">
                <div style="font-size:10px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#64748B;margin-bottom:4px;">${esc(kicker)}</div>
                <div style="font-size:16px;font-weight:700;letter-spacing:-0.02em;color:#0F172A;line-height:1.25;">${esc(title)}</div>
              </td>
              ${
                badge
                  ? `<td align="right" style="vertical-align:top;"><span style="display:inline-block;padding:4px 10px;border-radius:999px;border:1px solid #E2E8F0;background:#F8FAFC;color:#475569;font-size:10px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;white-space:nowrap;">${esc(badge)}</span></td>`
                  : ''
              }
            </tr>
          </table>
          ${infoText ? infoNote(infoText) : ''}
  `;
}

function cardClose() {
  return `
        </td>
      </tr>
    </table>
  `;
}

function emptyState(text) {
  return `<div style="padding:14px 16px;background:#F8FAFC;border:1px dashed #CBD5E1;border-radius:10px;font-size:13px;color:#64748B;line-height:1.5;">${esc(text)}</div>`;
}

function kpiCell(label, value, sublineHtml, infoText = '') {
  return `
    <td width="33.33%" style="padding:6px;vertical-align:top;">
      <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:14px 14px 12px;">
        <div style="font-size:10px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:#64748B;margin-bottom:6px;">${esc(label)}</div>
        <div style="font-size:24px;font-weight:800;letter-spacing:-0.04em;color:#0F172A;line-height:1.1;margin-bottom:8px;">${esc(value)}</div>
        <div style="font-size:11px;color:#64748B;line-height:1.45;">${sublineHtml}</div>
        ${infoText ? infoNote(infoText, { compact: true, topDivider: true }) : ''}
      </div>
    </td>
  `;
}

function renderInsightItem(item) {
  const styles = {
    critical: { bg: '#FEF2F2', border: '#FECACA', badgeBg: '#DC2626', badgeText: '#FFFFFF' },
    opportunity: { bg: '#FFFBEB', border: '#FDE68A', badgeBg: '#1E293B', badgeText: '#FFFFFF' },
    positive: { bg: '#ECFDF5', border: '#A7F3D0', badgeBg: '#059669', badgeText: '#FFFFFF' },
    info: { bg: '#F8FAFC', border: '#E2E8F0', badgeBg: '#475569', badgeText: '#FFFFFF' },
  };
  const s = styles[item.priority] || styles.info;

  return `
    <div style="background:${s.bg};border:1px solid ${s.border};border-radius:10px;padding:12px 14px;margin-bottom:10px;">
      <div style="margin-bottom:4px;">
        <span style="display:inline-block;padding:2px 7px;border-radius:999px;background:${s.badgeBg};color:${s.badgeText};font-size:9px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;margin-right:8px;vertical-align:middle;">${esc(item.tag)}</span>
        <span style="font-size:13px;font-weight:700;color:#0F172A;vertical-align:middle;">${esc(item.title)}</span>
      </div>
      <div style="font-size:12px;color:#334155;line-height:1.5;">${esc(item.detail)}</div>
      ${
        item.action
          ? `<div style="font-size:12px;color:#0F172A;font-weight:600;margin-top:5px;line-height:1.45;">→ ${esc(item.action)}</div>`
          : ''
      }
    </div>
  `;
}

function renderSimpleTable(headers, rows, alignRightCols = []) {
  if (!rows || rows.length === 0) return '';
  const rightSet = new Set(alignRightCols);
  const thead = headers
    .map(
      (h, idx) =>
        `<th align="${rightSet.has(idx) ? 'right' : 'left'}" style="padding:8px 8px 8px ${idx === 0 ? '0' : '8px'};border-bottom:1px solid #E2E8F0;font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#64748B;">${esc(h)}</th>`
    )
    .join('');

  const tbody = rows
    .map(
      (cells) =>
        `<tr>${cells
          .map(
            (cell, idx) =>
              `<td align="${rightSet.has(idx) ? 'right' : 'left'}" style="padding:9px 8px 9px ${idx === 0 ? '0' : '8px'};border-bottom:1px solid #F1F5F9;font-size:12.5px;color:#1E293B;vertical-align:middle;">${cell}</td>`
          )
          .join('')}</tr>`
    )
    .join('');

  return `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
      <thead><tr>${thead}</tr></thead>
      <tbody>${tbody}</tbody>
    </table>
  `;
}

export function buildEmailSubject(report) {
  const { windows } = report.meta;
  const users = report.ga4?.overview?.yesterday?.totalUsers ?? 0;
  const deltaUsers = report.ga4?.overview?.deltas?.usersVsAvg7;
  const gscClicks7 = report.gsc?.last7?.clicks ?? 0;
  const gscImp7 = report.gsc?.last7?.impressions ?? 0;
  const convY = report.ga4?.conversions?.yesterday?.totalConversions ?? 0;
  const healthFlag = report.health?.allOk === false ? ' [ALERTA UPTIME]' : '';
  const mondayPrefix = windows.isMonday ? 'Semanal + ' : '';

  const usersDeltaStr =
    users > 0 && deltaUsers !== null && deltaUsers !== undefined
      ? ` (${deltaUsers >= 0 ? '+' : ''}${Math.round(deltaUsers)}%)`
      : '';

  return `[Vitrine Web] ${mondayPrefix}${windows.yesterdayShort} • ${fmtInt(users)} usuários${usersDeltaStr} • ${fmtInt(gscClicks7)} cliques / ${fmtInt(gscImp7)} imp (7d) • ${fmtInt(convY)} conv.${healthFlag}`;
}

export function renderEmailHtml(report, insights) {
  const { windows } = report.meta;
  const ga4 = report.ga4;
  const gsc = report.gsc;
  const health = report.health;

  const y = ga4?.overview?.yesterday || {
    totalUsers: 0,
    newUsers: 0,
    sessions: 0,
    engagementRate: 0,
    screenPageViews: 0,
    averageSessionDuration: 0,
  };
  const d = ga4?.overview?.deltas || {};
  const avg7 = ga4?.overview?.avg7Daily || { totalUsers: 0, sessions: 0, screenPageViews: 0 };
  const last7Ga4 = ga4?.overview?.last7 || { totalUsers: 0, sessions: 0, screenPageViews: 0, engagementRate: 0 };
  const prev7Ga4 = ga4?.overview?.prev7 || { totalUsers: 0, sessions: 0, screenPageViews: 0, engagementRate: 0 };

  const gscLatest = gsc?.latestDay || { date: null, clicks: 0, impressions: 0, ctr: 0, position: 0 };
  const gsc7 = gsc?.last7 || { clicks: 0, impressions: 0, ctr: 0, position: 0 };
  const gscPrev7 = gsc?.prev7 || { clicks: 0, impressions: 0, ctr: 0, position: 0 };

  const statusColor = health?.allOk ? '#10B981' : '#EF4444';
  const statusLabel = health?.allOk
    ? `Site Online · ${health.avgTtfbMs}ms`
    : 'Atenção · Falha em rota';

  // --- BLOCK 1: Executive KPIs + Insights ---
  const kpiBlock = `
    ${cardOpen(
      '01 · VISÃO EXECUTIVA',
      'KPIs do Dia & Comparativos',
      `Ontem · ${windows.yesterdayShort}`,
      'Resumo rápido do tráfego de ontem (GA4) e da presença no Google (Search Console). Badges verdes (▲) indicam alta e vermelhos (▼) indicam queda frente ao período anterior.'
    )}
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:-6px;width:calc(100% + 12px);border-collapse:separate;">
        <tr>
          ${kpiCell(
            'Usuários (Ontem)',
            fmtInt(y.totalUsers),
            `${deltaBadge(d.usersVsDayBefore, `vs ${windows.dayBeforeShort}`)}<div style="margin-top:4px;">Média 7d: <strong>${fmtDec(avg7.totalUsers, 1)}/dia</strong></div>`,
            'Pessoas únicas que acessaram o site ontem (GA4).'
          )}
          ${kpiCell(
            'Sessões (Ontem)',
            fmtInt(y.sessions),
            `${deltaBadge(d.sessionsVsAvg7, 'vs 7d')}<div style="margin-top:4px;">Engajadas: <strong>${fmtInt(y.engagedSessions ?? 0)} (${fmtDec(y.engagementRate, 1)}%)</strong></div>`,
            'Visitas iniciadas ontem. Engajadas = visitas com interação real (filtra bots/data centers de 0s).'
          )}
          ${kpiCell(
            'Visualizações',
            fmtInt(y.screenPageViews),
            `${deltaBadge(d.viewsVsDayBefore, `vs ${windows.dayBeforeShort}`)}<div style="margin-top:4px;">Tempo médio: <strong>${fmtDuration(y.averageSessionDuration)}</strong></div>`,
            'Total de páginas abertas ontem e duração média de cada visita.'
          )}
        </tr>
        <tr>
          ${kpiCell(
            'Google · Cliques (7d)',
            fmtInt(gsc7.clicks),
            `${deltaBadge(gsc?.deltas?.clicks7dVsPrev7d, 'vs 7d ant.')}<div style="margin-top:4px;">Último dia (${formatBrShort(gscLatest.date)}): <strong>${fmtInt(gscLatest.clicks)}</strong></div>`,
            'Total de cliques no seu site nos resultados orgânicos do Google nos últimos 7d.'
          )}
          ${kpiCell(
            'Google · Impressões (7d)',
            fmtInt(gsc7.impressions),
            `${deltaBadge(gsc?.deltas?.impressions7dVsPrev7d, 'vs 7d ant.')}<div style="margin-top:4px;">Último dia (${formatBrShort(gscLatest.date)}): <strong>${fmtInt(gscLatest.impressions)}</strong></div>`,
            'Quantas vezes alguma página do site apareceu nas buscas do Google nos últimos 7d.'
          )}
          ${kpiCell(
            'CTR & Posição Média',
            `${fmtDec(gsc7.ctr, 1)}%`,
            `<div style="margin-top:2px;">Posição média 7d: <strong>#${fmtDec(gsc7.position, 1)}</strong></div><div style="margin-top:4px;">Conversões (ontem): <strong>${fmtInt(ga4?.conversions?.yesterday?.totalConversions ?? 0)}</strong></div>`,
            'CTR = % de impressões que viraram clique. Pos. #1–#10 equivale à 1ª página do Google.'
          )}
        </tr>
      </table>

      <div style="margin-top:20px;padding-top:16px;border-top:1px solid #F1F5F9;">
        <div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#64748B;margin-bottom:4px;">Diagnóstico & Otimizações Prioritárias</div>
        ${infoNote('Alertas e sugestões gerados automaticamente cruzando tráfego, SEO, conversões e uptime para orientar melhorias rápidas.', { compact: true })}
        ${insights.map(renderInsightItem).join('')}
      </div>
    ${cardClose()}
  `;

  // --- MONDAY SPECIAL EDITION BLOCK ---
  const mondayBlock = windows.isMonday
    ? `
    ${cardOpen(
      'EDIÇÃO ESPECIAL · SEGUNDA-FEIRA',
      'Fechamento Semanal (7d) & Evolução 28 Dias',
      `${formatBrShort(windows.last7.start)}–${formatBrShort(windows.last7.end)}`,
      'Comparativo consolidado da semana encerrada contra a semana anterior e acumulado de 28 dias para medir a curva real de crescimento.'
    )}
      ${renderSimpleTable(
        ['Métrica', 'Últimos 7d', '7d Anteriores', 'Últimos 28d', 'Variação 28d'],
        [
          [
            '<strong>Usuários (GA4)</strong>',
            fmtInt(last7Ga4.totalUsers),
            fmtInt(prev7Ga4.totalUsers),
            fmtInt(ga4?.overview?.last28?.totalUsers ?? 0),
            deltaBadge(d.users28dVsPrev28d),
          ],
          [
            '<strong>Sessões (GA4)</strong>',
            fmtInt(last7Ga4.sessions),
            fmtInt(prev7Ga4.sessions),
            fmtInt(ga4?.overview?.last28?.sessions ?? 0),
            deltaBadge(d.sessions28dVsPrev28d),
          ],
          [
            '<strong>Sessões Engajadas (GA4)</strong>',
            fmtInt(last7Ga4.engagedSessions ?? 0),
            fmtInt(prev7Ga4.engagedSessions ?? 0),
            fmtInt(ga4?.overview?.last28?.engagedSessions ?? 0),
            `<span style="color:#64748B;font-size:11px;">${fmtDec(last7Ga4.engagementRate ?? 0, 1)}% (7d)</span>`,
          ],
          [
            '<strong>Cliques Google (GSC)</strong>',
            fmtInt(gsc7.clicks),
            fmtInt(gscPrev7.clicks),
            fmtInt(gsc?.last28?.clicks ?? 0),
            deltaBadge(gsc?.deltas?.clicks28dVsPrev28d),
          ],
          [
            '<strong>Impressões Google (GSC)</strong>',
            fmtInt(gsc7.impressions),
            fmtInt(gscPrev7.impressions),
            fmtInt(gsc?.last28?.impressions ?? 0),
            deltaBadge(gsc?.deltas?.impressions28dVsPrev28d),
          ],
          [
            '<strong>Posição Média Google</strong>',
            `#${fmtDec(gsc7.position, 1)}`,
            `#${fmtDec(gscPrev7.position, 1)}`,
            `#${fmtDec(gsc?.last28?.position ?? 0, 1)}`,
            `<span style="color:#64748B;font-size:11px;">CTR ${fmtDec(gsc?.last28?.ctr ?? 0, 1)}%</span>`,
          ],
        ],
        [1, 2, 3, 4]
      )}
    ${cardClose()}
  `
    : '';

  // --- BLOCK 2: Acquisition, Referrers & AI Radar ---
  const channels =
    ga4?.acquisition?.channelsYesterday?.length > 0
      ? ga4.acquisition.channelsYesterday
      : ga4?.acquisition?.channels7d || [];
  const channelsLabel =
    ga4?.acquisition?.channelsYesterday?.length > 0 ? `Ontem · ${windows.yesterdayShort}` : 'Últimos 7d';
  const totalChSessions = channels.reduce((s, r) => s + r.sessions, 0) || 1;

  const channelsHtml =
    channels.length > 0
      ? renderSimpleTable(
          ['Canal', 'Sessões', 'Usuários', 'Engaj.'],
          channels.slice(0, 6).map((c) => {
            const share = Math.round((c.sessions / totalChSessions) * 100);
            return [
              `<div style="font-weight:600;color:#0F172A;">${esc(c.channel)} <span style="font-weight:400;color:#64748B;font-size:11px;">(${share}%)</span></div>${progressBar(share)}`,
              fmtInt(c.sessions),
              fmtInt(c.users),
              `${fmtDec(c.engagementRate, 0)}%`,
            ];
          }),
          [1, 2, 3]
        )
      : emptyState('Nenhuma sessão atribuída no GA4 ainda nesta janela.');

  const sources7 = ga4?.acquisition?.sourceMedium7d || [];
  const sourcesHtml =
    sources7.length > 0
      ? `<div style="margin-top:16px;"><div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#64748B;margin-bottom:8px;">Origem / Mídia (Últimos 7 dias)</div>${renderSimpleTable(
          ['Source / Medium', 'Sessões', 'Usuários'],
          sources7.slice(0, 8).map((s) => [esc(s.sourceMedium), fmtInt(s.sessions), fmtInt(s.users)]),
          [1, 2]
        )}</div>`
      : '';

  const refs7 = ga4?.acquisition?.referrers7d || [];
  const refsHtml =
    refs7.length > 0
      ? `<div style="margin-top:16px;"><div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#64748B;margin-bottom:8px;">Referrers Externos (7d)</div>${renderSimpleTable(
          ['URL de Origem', 'Sessões'],
          refs7.slice(0, 6).map((r) => [
            `<span style="word-break:break-all;font-size:11.5px;color:#334155;">${esc(r.url.slice(0, 95))}</span>`,
            fmtInt(r.sessions),
          ]),
          [1]
        )}</div>`
      : '';

  const utms = ga4?.acquisition?.utmCampaigns7d || [];
  const utmsHtml =
    utms.length > 0
      ? `<div style="margin-top:16px;"><div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#64748B;margin-bottom:8px;">Campanhas UTM (7d)</div>${renderSimpleTable(
          ['Campanha', 'Origem', 'Sessões'],
          utms.slice(0, 5).map((u) => [esc(u.campaign), esc(u.sourceMedium), fmtInt(u.sessions)]),
          [2]
        )}</div>`
      : '';

  const aiHits = ga4?.acquisition?.aiRadar7d || [];
  const aiRadarHtml = `
    <div style="margin-top:16px;padding:12px 14px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;">
      <div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#0F172A;margin-bottom:4px;">Radar de Tráfego por IA (ChatGPT · Perplexity · Claude · Gemini)</div>
      ${infoNote('Detecta automaticamente visitas vindas de links recomendados dentro de respostas de buscadores de IA (GEO).', { compact: true })}
      ${
        aiHits.length > 0
          ? aiHits
              .map(
                (a) =>
                  `<span style="display:inline-block;margin:3px 6px 3px 0;padding:4px 10px;border-radius:999px;background:#0F172A;color:#FFFFFF;font-size:11px;font-weight:600;">${esc(a.platform)}: ${fmtInt(a.sessions)} sessões</span>`
              )
              .join('')
          : `<div style="font-size:12px;color:#64748B;">Nenhuma sessão de referência direta de plataformas de IA nos últimos 7 dias (llms.txt + IndexNow ativos).</div>`
      }
    </div>
  `;

  const acquisitionBlock = `
    ${cardOpen(
      '02 · AQUISIÇÃO',
      'Origens, Referrers & Radar de IA',
      channelsLabel,
      'Mostra por onde os visitantes encontraram o site (Busca Orgânica, Direto, Redes Sociais, links externos, campanhas UTM e ferramentas de IA). A barra indica a participação (%) de cada canal.'
    )}
      ${channelsHtml}
      ${sourcesHtml}
      ${refsHtml}
      ${utmsHtml}
      ${aiRadarHtml}
    ${cardClose()}
  `;

  // --- BLOCK 3: Search Console Queries & SEO Opportunities ---
  const queries7 = gsc?.queries7d || [];
  const queriesLatest = gsc?.queriesLatestDay || [];
  const newQueries = gsc?.newQueries7d || [];
  const quickWins = gsc?.quickWins7d || [];
  const gscPages = gsc?.pages7d || [];

  const gscLatestHtml =
    queriesLatest.length > 0
      ? `<div style="margin-bottom:16px;"><div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#64748B;margin-bottom:8px;">Buscas no Último Dia Disponível (${formatBrFull(gscLatest.date)})</div>${renderSimpleTable(
          ['Termo Pesquisado', 'Cliques', 'Imp.', 'Pos.'],
          queriesLatest.slice(0, 8).map((q) => [
            `<strong style="color:#0F172A;">${esc(q.query)}</strong>`,
            fmtInt(q.clicks),
            fmtInt(q.impressions),
            `#${fmtDec(q.position, 1)}`,
          ]),
          [1, 2, 3]
        )}</div>`
      : `<div style="margin-bottom:14px;font-size:12px;color:#64748B;">Último dia com dados no Google (${formatBrFull(gscLatest.date)}): <strong>${fmtInt(gscLatest.clicks)} cliques</strong> · <strong>${fmtInt(gscLatest.impressions)} impressões</strong> (termos individuais ainda sendo consolidados pelo Google).</div>`;

  const queries7Html =
    queries7.length > 0
      ? `<div style="margin-bottom:16px;"><div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#64748B;margin-bottom:8px;">Top Palavras-chave (Últimos 7 dias)</div>${renderSimpleTable(
          ['O que pesquisaram', 'Cliques', 'Imp.', 'CTR', 'Pos.'],
          queries7.slice(0, 12).map((q) => [
            `<span style="font-weight:600;color:#0F172A;">${esc(q.query)}</span>`,
            fmtInt(q.clicks),
            fmtInt(q.impressions),
            `${fmtDec(q.ctr, 1)}%`,
            `#${fmtDec(q.position, 1)}`,
          ]),
          [1, 2, 3, 4]
        )}</div>`
      : emptyState('Nenhuma palavra-chave registrada no Google Search Console nos últimos 7 dias.');

  const newQueriesHtml =
    newQueries.length > 0
      ? `<div style="margin-bottom:16px;padding:12px 14px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;">
          <div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#059669;margin-bottom:4px;">Novas Palavras-chave Descobertas (7d)</div>
          ${infoNote('Termos que apareceram pela primeira vez nos últimos 7 dias (não existiam nos 7d anteriores). O número entre parênteses é a posição média.', { compact: true })}
          <div>${newQueries
            .map(
              (q) =>
                `<span style="display:inline-block;margin:2px 6px 4px 0;padding:4px 9px;border-radius:999px;background:#FFFFFF;border:1px solid #CBD5E1;color:#0F172A;font-size:11.5px;">${esc(q.query)} <span style="color:#64748B;">(#${fmtDec(q.position, 0)})</span></span>`
            )
            .join('')}</div>
        </div>`
      : '';

  const quickWinsHtml =
    quickWins.length > 0
      ? `<div style="margin-bottom:16px;"><div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#D97706;margin-bottom:4px;">Oportunidades "Quase Lá" (Posições 4–20 · Baixo CTR)</div>${infoNote('Consultas em que você já está perto do topo do Google, mas ainda recebe poucos cliques — melhorar título e meta description costuma gerar ganho rápido.', { compact: true })}${renderSimpleTable(
          ['Palavra-chave', 'Imp.', 'CTR', 'Pos.'],
          quickWins.map((q) => [
            `<strong style="color:#0F172A;">${esc(q.query)}</strong>`,
            fmtInt(q.impressions),
            `${fmtDec(q.ctr, 1)}%`,
            `#${fmtDec(q.position, 1)}`,
          ]),
          [1, 2, 3]
        )}</div>`
      : '';

  const gscPagesHtml =
    gscPages.length > 0
      ? `<div><div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#64748B;margin-bottom:4px;">Top Páginas no Google (7d)</div>${infoNote('Quais URLs do seu site mais apareceram e receberam cliques nas pesquisas orgânicas do Google.', { compact: true })}${renderSimpleTable(
          ['Rota', 'Cliques', 'Imp.', 'Pos.'],
          gscPages.slice(0, 8).map((p) => [
            `<span style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px;color:#0F172A;">${esc(p.path)}</span>`,
            fmtInt(p.clicks),
            fmtInt(p.impressions),
            `#${fmtDec(p.position, 1)}`,
          ]),
          [1, 2, 3]
        )}</div>`
      : '';

  const seoBlock = `
    ${cardOpen(
      '03 · PESQUISA ORGÂNICA (GSC)',
      'Palavras-chave & Oportunidades SEO',
      `Último dia: ${formatBrShort(gscLatest.date)}`,
      'O que as pessoas digitaram no Google quando o site apareceu. Imp. = nº de aparições na busca · CTR = cliques ÷ impressões · Pos. = posição média (#1 é o topo, #1–#10 é a 1ª página). O Google tem atraso natural de 24–48h para fechar dados diários.'
    )}
      ${gscLatestHtml}
      ${queries7Html}
      ${newQueriesHtml}
      ${quickWinsHtml}
      ${gscPagesHtml}
    ${cardClose()}
  `;

  // --- BLOCK 4: Pages, PT vs EN & Devices ---
  const loc7 = ga4?.behavior?.localeSplit7d || {
    pt: { views: 0, sharePct: 0 },
    en: { views: 0, sharePct: 0 },
  };
  const pagesToShow =
    ga4?.behavior?.pagesYesterday?.length > 0
      ? ga4.behavior.pagesYesterday
      : ga4?.behavior?.pages7d || [];
  const pagesBadge =
    ga4?.behavior?.pagesYesterday?.length > 0 ? `Ontem · ${windows.yesterdayShort}` : 'Últimos 7d';

  const localeBarHtml = `
    <div style="margin-bottom:16px;padding:12px 14px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
        <tr>
          <td style="font-size:12px;font-weight:600;color:#0F172A;">Brasil (PT) · ${fmtInt(loc7.pt.views)} views (${fmtDec(loc7.pt.sharePct, 0)}%)</td>
          <td align="right" style="font-size:12px;font-weight:600;color:#475569;">Internacional (/en) · ${fmtInt(loc7.en.views)} views (${fmtDec(loc7.en.sharePct, 0)}%)</td>
        </tr>
      </table>
      ${progressBar(loc7.pt.views + loc7.en.views > 0 ? loc7.pt.sharePct : 50, '#1E293B')}
    </div>
  `;

  const pagesHtml =
    pagesToShow.length > 0
      ? renderSimpleTable(
          ['Página', 'Views', 'Usuários', 'Tempo', 'Engaj.'],
          pagesToShow.slice(0, 10).map((p) => [
            `<span style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px;color:#0F172A;">${esc(p.path)}</span>`,
            fmtInt(p.views),
            fmtInt(p.users),
            fmtDuration(p.avgDuration),
            `${fmtDec(p.engagementRate, 0)}%`,
          ]),
          [1, 2, 3, 4]
        )
      : emptyState('Nenhuma visualização de página registrada no GA4 ainda nesta janela.');

  const landings = ga4?.behavior?.landingPages7d || [];
  const landingsHtml =
    landings.length > 0
      ? `<div style="margin-top:16px;"><div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#64748B;margin-bottom:8px;">Landing Pages de Entrada (7d)</div>${renderSimpleTable(
          ['Página de Entrada', 'Sessões', 'Engaj.', 'Rejeição'],
          landings.slice(0, 6).map((l) => [
            `<span style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px;color:#0F172A;">${esc(l.path)}</span>`,
            fmtInt(l.sessions),
            `${fmtDec(l.engagementRate, 0)}%`,
            `${fmtDec(l.bounceRate, 0)}%`,
          ]),
          [1, 2, 3]
        )}</div>`
      : '';

  const devices = ga4?.behavior?.devices7d || [];
  const gscDevices = gsc?.devices7d || [];
  const devicesHtml =
    devices.length > 0
      ? `<div style="margin-top:16px;"><div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#64748B;margin-bottom:8px;">Dispositivos (GA4 · 7d)</div>${renderSimpleTable(
          ['Dispositivo', 'Sessões', 'Engaj.', 'Tempo'],
          devices.map((dv) => [
            `<strong style="text-transform:capitalize;">${esc(dv.device)}</strong>`,
            fmtInt(dv.sessions),
            `${fmtDec(dv.engagementRate, 0)}%`,
            fmtDuration(dv.avgDuration),
          ]),
          [1, 2, 3]
        )}</div>`
      : gscDevices.length > 0
        ? `<div style="margin-top:16px;"><div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#64748B;margin-bottom:8px;">Dispositivos nas Buscas Google (GSC · 7d)</div>${renderSimpleTable(
            ['Dispositivo', 'Cliques', 'Imp.', 'Pos.'],
            gscDevices.map((dv) => [
              `<strong>${esc(dv.device)}</strong>`,
              fmtInt(dv.clicks),
              fmtInt(dv.impressions),
              `#${fmtDec(dv.position, 1)}`,
            ]),
            [1, 2, 3]
          )}</div>`
        : '';

  const browsers = ga4?.behavior?.browsers7d || [];
  const browsersHtml =
    browsers.length > 0
      ? `<div style="margin-top:12px;font-size:11.5px;color:#64748B;">Navegadores (7d): ${browsers
          .map((b) => `<strong>${esc(b.browser)}</strong> (${fmtInt(b.sessions)})`)
          .join(' · ')}</div>`
      : '';

  const behaviorBlock = `
    ${cardOpen(
      '04 · COMPORTAMENTO',
      'Páginas, PT vs EN & Dispositivos',
      pagesBadge,
      'Quais páginas despertaram mais interesse, divisão de audiência entre Brasil (PT) e Internacional (/en), portas de entrada (Landing Pages) e desempenho em Mobile vs Desktop. Rejeição = % de visitas sem interação.'
    )}
      ${localeBarHtml}
      ${pagesHtml}
      ${landingsHtml}
      ${devicesHtml}
      ${browsersHtml}
    ${cardClose()}
  `;

  // --- BLOCK 5: Geography ---
  const geoGa4 =
    ga4?.geography?.yesterday?.length > 0 ? ga4.geography.yesterday : ga4?.geography?.last7 || [];
  const geoGsc = gsc?.countries7d || [];

  const geoGa4Html =
    geoGa4.length > 0
      ? `<div style="margin-bottom:16px;"><div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#64748B;margin-bottom:8px;">Acessos por Cidade / Estado / País (GA4)</div>${renderSimpleTable(
          ['Localidade', 'Usuários', 'Sessões', 'Engaj.'],
          geoGa4.slice(0, 10).map((g) => {
            const loc = [g.city, g.region, g.country]
              .filter((v) => v && v !== '(not set)')
              .join(', ');
            return [
              `<strong style="color:#0F172A;">${esc(loc || g.country)}</strong>`,
              fmtInt(g.users),
              fmtInt(g.sessions),
              `${fmtDec(g.engagementRate, 0)}%`,
            ];
          }),
          [1, 2, 3]
        )}</div>`
      : '';

  const geoGscHtml =
    geoGsc.length > 0
      ? `<div><div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#64748B;margin-bottom:8px;">Buscas no Google por País (GSC · 7d)</div>${renderSimpleTable(
          ['País', 'Cliques', 'Imp.', 'CTR', 'Pos.'],
          geoGsc.slice(0, 8).map((c) => [
            `<strong>${esc(COUNTRY_NAMES_PT[c.countryCode] || c.countryCode)}</strong> <span style="color:#64748B;font-size:11px;">(${esc(c.countryCode)})</span>`,
            fmtInt(c.clicks),
            fmtInt(c.impressions),
            `${fmtDec(c.ctr, 1)}%`,
            `#${fmtDec(c.position, 1)}`,
          ]),
          [1, 2, 3, 4]
        )}</div>`
      : '';

  const geoBlock = `
    ${cardOpen(
      '05 · GEOGRAFIA',
      'Brasil & Expansão Internacional',
      'GA4 + GSC',
      'Distribuição geográfica dos visitantes reais no site (por cidade, estado e país no GA4) e dos países onde seu site apareceu nas buscas do Google (GSC).'
    )}
      ${geoGa4Html || geoGscHtml ? `${geoGa4Html}${geoGscHtml}` : emptyState('Sem dados geográficos registrados nesta janela.')}
    ${cardClose()}
  `;

  // --- BLOCK 6: Conversion Funnel ---
  const convY = ga4?.conversions?.yesterday?.byName || {};
  const conv7 = ga4?.conversions?.last7?.byName || {};
  const convDetails = ga4?.conversions?.detail7d || [];

  const convSummaryRows = Object.entries(EVENT_LABELS).map(([key, label]) => [
    `<strong style="color:#0F172A;">${esc(label)}</strong> <span style="font-family:monospace;font-size:10.5px;color:#94A3B8;">${esc(key)}</span>`,
    fmtInt(convY[key]?.count ?? 0),
    fmtInt(conv7[key]?.count ?? 0),
  ]);

  const convDetailHtml =
    convDetails.length > 0
      ? `<div style="margin-top:16px;"><div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#64748B;margin-bottom:8px;">Atribuição de Eventos (Últimos 7 dias)</div>${renderSimpleTable(
          ['Evento', 'Página', 'Origem / Mídia', 'Qtd'],
          convDetails.slice(0, 10).map((e) => [
            esc(EVENT_LABELS[e.eventName] || e.eventName),
            `<span style="font-family:monospace;font-size:11px;">${esc(e.pagePath)}</span>`,
            esc(e.sourceMedium),
            fmtInt(e.count),
          ]),
          [3]
        )}</div>`
      : '';

  const conversionBlock = `
    ${cardOpen(
      '06 · CONVERSÃO',
      'Funil de Leads & Eventos Chave',
      `Taxa 7d: ${fmtDec(ga4?.conversions?.last7?.conversionRatePct ?? 0, 1)}%`,
      'Ações comerciais rastreadas automaticamente no site (formulário de briefing, botão WhatsApp, agendamento Cal.com, clique de e-mail e troca de idioma). Taxa = conversões comerciais ÷ total de sessões.'
    )}
      ${renderSimpleTable(['Evento', `Ontem (${windows.yesterdayShort})`, 'Últimos 7d'], convSummaryRows, [1, 2])}
      ${convDetailHtml}
    ${cardClose()}
  `;

  // --- BLOCK 7: Technical Health, Sitemap & Speed ---
  const endpoints = health?.endpoints || [];
  const endpointsHtml = renderSimpleTable(
    ['Endpoint', 'Status', 'TTFB'],
    endpoints.map((ep) => [
      `<strong style="color:#0F172A;">${esc(ep.label)}</strong>`,
      ep.ok
        ? `<span style="display:inline-block;padding:2px 8px;border-radius:999px;background:#ECFDF5;color:#059669;font-size:11px;font-weight:600;">HTTP ${ep.status}</span>`
        : `<span style="display:inline-block;padding:2px 8px;border-radius:999px;background:#FEF2F2;color:#DC2626;font-size:11px;font-weight:600;">${esc(ep.error || `HTTP ${ep.status}`)}</span>`,
      `${fmtInt(ep.ttfbMs)}ms`,
    ]),
    [1, 2]
  );

  const sitemaps = gsc?.sitemaps || [];
  const sitemapsHtml =
    sitemaps.length > 0
      ? `<div style="margin-top:16px;"><div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#64748B;margin-bottom:8px;">Sitemaps no Google Search Console</div>${renderSimpleTable(
          ['Sitemap', 'URLs', 'Erros', 'Último Crawl'],
          sitemaps.map((sm) => [
            `<span style="font-family:monospace;font-size:11px;">${esc(sm.path.replace('https://agenciavitrineweb.com.br', ''))}</span>`,
            fmtInt(sm.submitted),
            sm.errors > 0
              ? `<strong style="color:#DC2626;">${sm.errors}</strong>`
              : `<span style="color:#059669;font-weight:600;">0</span>`,
            sm.lastDownloaded ? formatBrShort(sm.lastDownloaded.slice(0, 10)) : 'Em fila',
          ]),
          [1, 2, 3]
        )}</div>`
      : '';

  const psi = health?.pageSpeedMobile;
  const psiHtml = psi?.available
    ? `<div style="margin-top:16px;padding:12px 14px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;">
        <div style="font-size:10px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#64748B;margin-bottom:6px;">PageSpeed Mobile · Core Web Vitals (/)</div>
        <div style="font-size:12.5px;color:#0F172A;">
          Performance: <strong>${psi.performance ?? '—'}/100</strong> ·
          SEO: <strong>${psi.seo ?? '—'}/100</strong> ·
          Acessibilidade: <strong>${psi.accessibility ?? '—'}/100</strong> ·
          LCP: <strong>${esc(psi.lcp || '—')}</strong> ·
          CLS: <strong>${esc(psi.cls || '—')}</strong>
        </div>
      </div>`
    : `<div style="margin-top:14px;font-size:11.5px;color:#64748B;">PageSpeed Insights Mobile: ${esc(psi?.reason || 'indisponível hoje')} (uptime e TTFB reais verificados acima).</div>`;

  const healthBlock = `
    ${cardOpen(
      '07 · INFRAESTRUTURA',
      'Saúde Técnica, Sitemap & Velocidade',
      statusLabel,
      'Verificação em tempo real se as rotas críticas estão no ar (HTTP 200/204), TTFB = tempo de resposta do servidor em milissegundos (ideal < 600ms) e status de leitura do sitemap.xml pelo Googlebot.'
    )}
      ${endpointsHtml}
      ${sitemapsHtml}
      ${psiHtml}
    ${cardClose()}
  `;

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${esc(buildEmailSubject(report))}</title>
</head>
<body style="margin:0;padding:0;background-color:#F0F4F8;font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1E293B;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F0F4F8;padding:24px 12px 36px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:680px;margin:0 auto;">

          <!-- BRAND HEADER (VITRINE WEB IDENTITY) -->
          <tr>
            <td>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#0F172A;border-radius:16px;margin-bottom:16px;border:1px solid #1E293B;border-collapse:separate;">
                <tr>
                  <td style="padding:24px 26px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="vertical-align:middle;">
                          <div style="font-size:10px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:#94A3B8;margin-bottom:6px;">
                            ${windows.isMonday ? 'EDIÇÃO SEMANAL + DIÁRIA' : 'RELATÓRIO DIÁRIO DE DESEMPENHO'}
                          </div>
                          <div style="font-size:22px;font-weight:800;letter-spacing:-0.04em;color:#F8FAFC;line-height:1.15;">
                            VITRINE WEB
                          </div>
                          <div style="font-size:13px;color:#CBD5E1;margin-top:6px;">
                            Referência: <strong style="color:#FFFFFF;">${esc(windows.yesterdayEditorial)}</strong>
                          </div>
                        </td>
                        <td align="right" style="vertical-align:top;">
                          <span style="display:inline-block;padding:6px 12px;border-radius:999px;background:#1E293B;border:1px solid #334155;color:#F8FAFC;font-size:11px;font-weight:600;white-space:nowrap;">
                            <span style="display:inline-block;width:7px;height:7px;border-radius:999px;background:${statusColor};margin-right:6px;vertical-align:middle;"></span>${esc(statusLabel)}
                          </span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- REPORT CARDS -->
          <tr>
            <td>
              ${kpiBlock}
              ${mondayBlock}
              ${acquisitionBlock}
              ${seoBlock}
              ${behaviorBlock}
              ${geoBlock}
              ${conversionBlock}
              ${healthBlock}
            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td style="padding:8px 8px 0;text-align:center;">
              <div style="font-size:12px;color:#475569;margin-bottom:8px;">
                <a href="https://agenciavitrineweb.com.br/" style="color:#0F172A;font-weight:600;text-decoration:none;">agenciavitrineweb.com.br</a>
                &nbsp;·&nbsp;
                <a href="https://analytics.google.com/" style="color:#475569;text-decoration:none;">Google Analytics 4</a>
                &nbsp;·&nbsp;
                <a href="https://search.google.com/search-console" style="color:#475569;text-decoration:none;">Search Console</a>
              </div>
              <div style="font-size:11px;color:#64748B;line-height:1.5;">
                Snapshot completo anexado em <strong>vitrine-web-report-${esc(windows.yesterday)}.json</strong> para histórico e análises futuras.<br />
                Gerado automaticamente em ${esc(windows.generatedAtBrt)} (BRT) via Vercel Schedules + Resend.
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function renderEmailText(report, insights) {
  const { windows } = report.meta;
  const y = report.ga4?.overview?.yesterday;
  const gsc7 = report.gsc?.last7;
  const gscLatest = report.gsc?.latestDay;

  const lines = [
    `VITRINE WEB — ${windows.isMonday ? 'RELATÓRIO SEMANAL + DIÁRIO' : 'RELATÓRIO DIÁRIO DE DESEMPENHO'}`,
    `Referência: ${windows.yesterdayEditorial} (Gerado em ${windows.generatedAtBrt} BRT)`,
    '====================================================================',
    '',
    '01. KPIs EXECUTIVOS',
    `- GA4 Ontem (${windows.yesterdayShort}): ${fmtInt(y?.totalUsers)} usuários | ${fmtInt(y?.sessions)} sessões (${fmtInt(y?.engagedSessions ?? 0)} engajadas) | ${fmtInt(y?.screenPageViews)} views | Engaj. ${fmtDec(y?.engagementRate, 1)}% | Tempo ${fmtDuration(y?.averageSessionDuration)}`,
    `- GSC Último Dia (${formatBrShort(gscLatest?.date)}): ${fmtInt(gscLatest?.clicks)} cliques | ${fmtInt(gscLatest?.impressions)} impressões | Pos #${fmtDec(gscLatest?.position, 1)}`,
    `- GSC 7 dias: ${fmtInt(gsc7?.clicks)} cliques | ${fmtInt(gsc7?.impressions)} impressões | CTR ${fmtDec(gsc7?.ctr, 1)}% | Pos #${fmtDec(gsc7?.position, 1)}`,
    `- Conversões ontem: ${fmtInt(report.ga4?.conversions?.yesterday?.totalConversions)} (7d: ${fmtInt(report.ga4?.conversions?.last7?.totalConversions)})`,
    '',
    'DIAGNÓSTICO & RECOMENDAÇÕES',
    ...insights.map((i) => `- [${i.tag}] ${i.title}: ${i.detail}${i.action ? ` -> ${i.action}` : ''}`),
    '',
    'TOP PALAVRAS-CHAVE (GSC 7d)',
    ...(report.gsc?.queries7d?.length
      ? report.gsc.queries7d
          .slice(0, 10)
          .map(
            (q) =>
              `- "${q.query}": ${q.clicks} cliques | ${q.impressions} imp | CTR ${q.ctr}% | Pos #${q.position}`
          )
      : ['- Sem palavras-chave registradas nos últimos 7 dias.']),
    '',
    'SAÚDE TÉCNICA',
    ...(report.health?.endpoints || []).map(
      (e) => `- ${e.label}: ${e.ok ? `HTTP ${e.status}` : e.error || `HTTP ${e.status}`} (${e.ttfbMs}ms)`
    ),
    '',
    `Anexo estruturado incluído: vitrine-web-report-${windows.yesterday}.json`,
  ];

  return lines.join('\n');
}
