import { google } from 'googleapis';
import fs from 'fs';
import path from 'path';

const SITE_ORIGIN = 'https://agenciavitrineweb.com.br';
const GSC_SITE_URL = `${SITE_ORIGIN}/`;
const DEFAULT_GA4_PROPERTY_ID = '567391074';

const AI_REFERRER_PATTERNS = [
  { name: 'ChatGPT', pattern: /(chatgpt\.com|chat\.openai\.com|openai\.com)/i },
  { name: 'Perplexity', pattern: /perplexity\.ai/i },
  { name: 'Claude', pattern: /claude\.ai/i },
  { name: 'Gemini', pattern: /(gemini\.google\.com|bard\.google\.com)/i },
  { name: 'Copilot', pattern: /(copilot\.microsoft\.com|bing\.com\/chat)/i },
  { name: 'You.com / Phind', pattern: /(you\.com|phind\.com)/i },
];

const US_DATACENTER_CITIES = new Set([
  'glenview',
  'boardman',
  'chantilly',
  'council bluffs',
  'ashburn',
  'prineville',
  'birmingham',
  'the dalles',
  'boydton',
  'quincy',
]);

const CONVERSION_EVENTS = new Set([
  'lead_form_submit',
  'whatsapp_click',
  'schedule_call_click',
  'email_click',
]);

const TRACKED_KEY_EVENTS = [
  'lead_form_submit',
  'whatsapp_click',
  'schedule_call_click',
  'email_click',
  'language_switch',
];

const HEALTH_ENDPOINTS = [
  { label: 'Home PT (/)', url: `${SITE_ORIGIN}/`, method: 'GET' },
  { label: 'Home EN (/en)', url: `${SITE_ORIGIN}/en`, method: 'GET' },
  { label: 'Sitemap XML', url: `${SITE_ORIGIN}/sitemap.xml`, method: 'GET' },
  { label: 'LLMs.txt (GEO)', url: `${SITE_ORIGIN}/llms.txt`, method: 'GET' },
  { label: 'API Lead (/api/lead)', url: `${SITE_ORIGIN}/api/lead`, method: 'OPTIONS' },
];

function num(val) {
  const n = Number(val);
  return Number.isFinite(n) ? n : 0;
}

function round(val, decimals = 2) {
  const factor = 10 ** decimals;
  return Math.round(num(val) * factor) / factor;
}

function calcDeltaPct(current, baseline) {
  if (!Number.isFinite(current) || !Number.isFinite(baseline)) return null;
  if (baseline === 0) return current > 0 ? 100 : 0;
  return round(((current - baseline) / baseline) * 100, 1);
}

/**
 * Loads Google Service Account credentials safely from:
 * 1. GOOGLE_SERVICE_ACCOUNT_B64 (recommended for Vercel env vars)
 * 2. GOOGLE_SERVICE_ACCOUNT_JSON (raw JSON string)
 * 3. Local google-credentials.json file (for local CLI execution)
 */
export function createGoogleAuth() {
  const scopes = [
    'https://www.googleapis.com/auth/webmasters.readonly',
    'https://www.googleapis.com/auth/analytics.readonly',
  ];

  const b64 = process.env.GOOGLE_SERVICE_ACCOUNT_B64?.trim();
  const rawJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim();

  if (b64) {
    const decoded = Buffer.from(b64, 'base64').toString('utf8');
    const credentials = JSON.parse(decoded);
    return new google.auth.GoogleAuth({ credentials, scopes });
  }

  if (rawJson) {
    const credentials = JSON.parse(rawJson);
    return new google.auth.GoogleAuth({ credentials, scopes });
  }

  const keyFile = path.resolve(process.cwd(), 'google-credentials.json');
  if (fs.existsSync(keyFile)) {
    return new google.auth.GoogleAuth({ keyFile, scopes });
  }

  throw new Error(
    'Credenciais Google ausentes: defina GOOGLE_SERVICE_ACCOUNT_B64, GOOGLE_SERVICE_ACCOUNT_JSON ou mantenha google-credentials.json localmente.'
  );
}

async function safeRun(label, fn, fallback, errors) {
  try {
    return await fn();
  } catch (err) {
    const msg = err?.response?.data?.error?.message || err?.message || String(err);
    errors.push({ source: label, message: msg });
    return fallback;
  }
}

function parseGa4OverviewRow(row) {
  if (!row?.metricValues) {
    return {
      totalUsers: 0,
      newUsers: 0,
      sessions: 0,
      engagedSessions: 0,
      engagementRate: 0,
      bounceRate: 0,
      screenPageViews: 0,
      averageSessionDuration: 0,
      eventCount: 0,
    };
  }
  const m = row.metricValues.map((v) => num(v.value));
  return {
    totalUsers: Math.round(m[0]),
    newUsers: Math.round(m[1]),
    sessions: Math.round(m[2]),
    engagedSessions: Math.round(m[3]),
    engagementRate: round(m[4] * 100, 1), // percentage 0..100
    bounceRate: round(m[5] * 100, 1), // percentage 0..100
    screenPageViews: Math.round(m[6]),
    averageSessionDuration: round(m[7], 1), // seconds
    eventCount: Math.round(m[8]),
  };
}

async function collectGa4(auth, windows, errors) {
  const propertyId = process.env.GA4_PROPERTY_ID || DEFAULT_GA4_PROPERTY_ID;
  const property = `properties/${propertyId}`;
  const analyticsdata = google.analyticsdata({ version: 'v1beta', auth });

  // GA4 Data API limits concurrent requests per property to 10; cap at 6 to guarantee zero quota spikes
  const MAX_GA4_CONCURRENCY = 6;
  let activeGa4 = 0;
  const ga4Queue = [];
  const acquireGa4Slot = () =>
    new Promise((resolve) => {
      if (activeGa4 < MAX_GA4_CONCURRENCY) {
        activeGa4 += 1;
        resolve();
      } else {
        ga4Queue.push(resolve);
      }
    });
  const releaseGa4Slot = () => {
    activeGa4 -= 1;
    const next = ga4Queue.shift();
    if (next) {
      activeGa4 += 1;
      next();
    }
  };

  const runReport = async (requestBody) => {
    await acquireGa4Slot();
    try {
      const res = await analyticsdata.properties.runReport({ property, requestBody });
      return res.data;
    } finally {
      releaseGa4Slot();
    }
  };

  const overviewMetrics = [
    { name: 'totalUsers' },
    { name: 'newUsers' },
    { name: 'sessions' },
    { name: 'engagedSessions' },
    { name: 'engagementRate' },
    { name: 'bounceRate' },
    { name: 'screenPageViews' },
    { name: 'averageSessionDuration' },
    { name: 'eventCount' },
  ];

  // Primary GA4 reports in parallel
  const [
    overviewYestRes,
    overviewPrevDayRes,
    overview7dRes,
    overviewPrev7dRes,
    overview28dRes,
    overviewPrev28dRes,
    channelsYestRes,
    channels7dRes,
    sourceMediumYestRes,
    sourceMedium7dRes,
    referrers7dRes,
    campaigns7dRes,
    pagesYestRes,
    pages7dRes,
    landingPages7dRes,
    devicesYestRes,
    devices7dRes,
    browsers7dRes,
    geoYestRes,
    geo7dRes,
    eventsYestRes,
    events7dRes,
    eventsDetail7dRes,
    localeEnUsersYestRes,
    localePtUsersYestRes,
    localeEnUsers7dRes,
    localePtUsers7dRes,
    botNoise7dRes,
  ] = await Promise.all([
    safeRun(
      'ga4:overview:yesterday',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.yesterday, endDate: windows.yesterday }],
          metrics: overviewMetrics,
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:overview:dayBefore',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.dayBefore, endDate: windows.dayBefore }],
          metrics: overviewMetrics,
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:overview:last7',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.last7.start, endDate: windows.last7.end }],
          metrics: overviewMetrics,
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:overview:prev7',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.prev7.start, endDate: windows.prev7.end }],
          metrics: overviewMetrics,
        }),
      null,
      errors
    ),
    windows.isMonday
      ? safeRun(
          'ga4:overview:last28',
          () =>
            runReport({
              dateRanges: [{ startDate: windows.last28.start, endDate: windows.last28.end }],
              metrics: overviewMetrics,
            }),
          null,
          errors
        )
      : Promise.resolve(null),
    windows.isMonday
      ? safeRun(
          'ga4:overview:prev28',
          () =>
            runReport({
              dateRanges: [{ startDate: windows.prev28.start, endDate: windows.prev28.end }],
              metrics: overviewMetrics,
            }),
          null,
          errors
        )
      : Promise.resolve(null),
    safeRun(
      'ga4:channels:yesterday',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.yesterday, endDate: windows.yesterday }],
          dimensions: [{ name: 'sessionDefaultChannelGroup' }],
          metrics: [{ name: 'sessions' }, { name: 'totalUsers' }, { name: 'engagementRate' }],
          orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
          limit: 10,
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:channels:last7',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.last7.start, endDate: windows.last7.end }],
          dimensions: [{ name: 'sessionDefaultChannelGroup' }],
          metrics: [{ name: 'sessions' }, { name: 'totalUsers' }, { name: 'engagementRate' }],
          orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
          limit: 10,
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:sourceMedium:yesterday',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.yesterday, endDate: windows.yesterday }],
          dimensions: [{ name: 'sessionSourceMedium' }],
          metrics: [{ name: 'sessions' }, { name: 'totalUsers' }, { name: 'engagementRate' }],
          orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
          limit: 10,
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:sourceMedium:last7',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.last7.start, endDate: windows.last7.end }],
          dimensions: [{ name: 'sessionSourceMedium' }],
          metrics: [{ name: 'sessions' }, { name: 'totalUsers' }, { name: 'engagementRate' }],
          orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
          limit: 12,
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:referrers:last7',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.last7.start, endDate: windows.last7.end }],
          dimensions: [{ name: 'pageReferrer' }],
          metrics: [{ name: 'sessions' }, { name: 'totalUsers' }],
          orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
          limit: 25,
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:campaigns:last7',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.last7.start, endDate: windows.last7.end }],
          dimensions: [{ name: 'sessionCampaignName' }, { name: 'sessionSourceMedium' }],
          metrics: [{ name: 'sessions' }, { name: 'totalUsers' }],
          orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
          limit: 10,
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:pages:yesterday',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.yesterday, endDate: windows.yesterday }],
          dimensions: [{ name: 'pagePath' }],
          metrics: [
            { name: 'screenPageViews' },
            { name: 'totalUsers' },
            { name: 'averageSessionDuration' },
            { name: 'engagementRate' },
          ],
          orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
          limit: 12,
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:pages:last7',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.last7.start, endDate: windows.last7.end }],
          dimensions: [{ name: 'pagePath' }],
          metrics: [
            { name: 'screenPageViews' },
            { name: 'totalUsers' },
            { name: 'averageSessionDuration' },
            { name: 'engagementRate' },
          ],
          orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
          limit: 20,
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:landingPages:last7',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.last7.start, endDate: windows.last7.end }],
          dimensions: [{ name: 'landingPage' }],
          metrics: [
            { name: 'sessions' },
            { name: 'totalUsers' },
            { name: 'engagementRate' },
            { name: 'bounceRate' },
          ],
          orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
          limit: 12,
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:devices:yesterday',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.yesterday, endDate: windows.yesterday }],
          dimensions: [{ name: 'deviceCategory' }],
          metrics: [
            { name: 'sessions' },
            { name: 'totalUsers' },
            { name: 'engagementRate' },
            { name: 'averageSessionDuration' },
          ],
          orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
          limit: 5,
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:devices:last7',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.last7.start, endDate: windows.last7.end }],
          dimensions: [{ name: 'deviceCategory' }],
          metrics: [
            { name: 'sessions' },
            { name: 'totalUsers' },
            { name: 'engagementRate' },
            { name: 'averageSessionDuration' },
          ],
          orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
          limit: 5,
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:browsers:last7',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.last7.start, endDate: windows.last7.end }],
          dimensions: [{ name: 'browser' }],
          metrics: [{ name: 'sessions' }, { name: 'totalUsers' }],
          orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
          limit: 5,
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:geo:yesterday',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.yesterday, endDate: windows.yesterday }],
          dimensions: [{ name: 'country' }, { name: 'region' }, { name: 'city' }],
          metrics: [{ name: 'totalUsers' }, { name: 'sessions' }, { name: 'engagementRate' }],
          orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
          limit: 12,
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:geo:last7',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.last7.start, endDate: windows.last7.end }],
          dimensions: [{ name: 'country' }, { name: 'region' }, { name: 'city' }],
          metrics: [{ name: 'totalUsers' }, { name: 'sessions' }, { name: 'engagementRate' }],
          orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
          limit: 15,
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:events:yesterday',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.yesterday, endDate: windows.yesterday }],
          dimensions: [{ name: 'eventName' }],
          metrics: [{ name: 'eventCount' }, { name: 'totalUsers' }],
          dimensionFilter: {
            filter: {
              fieldName: 'eventName',
              inListFilter: { values: TRACKED_KEY_EVENTS },
            },
          },
          orderBys: [{ metric: { metricName: 'eventCount' }, desc: true }],
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:events:last7',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.last7.start, endDate: windows.last7.end }],
          dimensions: [{ name: 'eventName' }],
          metrics: [{ name: 'eventCount' }, { name: 'totalUsers' }],
          dimensionFilter: {
            filter: {
              fieldName: 'eventName',
              inListFilter: { values: TRACKED_KEY_EVENTS },
            },
          },
          orderBys: [{ metric: { metricName: 'eventCount' }, desc: true }],
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:eventsDetail:last7',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.last7.start, endDate: windows.last7.end }],
          dimensions: [
            { name: 'eventName' },
            { name: 'pagePath' },
            { name: 'sessionSourceMedium' },
          ],
          metrics: [{ name: 'eventCount' }],
          dimensionFilter: {
            filter: {
              fieldName: 'eventName',
              inListFilter: { values: TRACKED_KEY_EVENTS },
            },
          },
          orderBys: [{ metric: { metricName: 'eventCount' }, desc: true }],
          limit: 20,
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:localeEnUsers:yesterday',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.yesterday, endDate: windows.yesterday }],
          metrics: [{ name: 'totalUsers' }],
          dimensionFilter: {
            filter: {
              fieldName: 'pagePath',
              stringFilter: { matchType: 'BEGINS_WITH', value: '/en' },
            },
          },
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:localePtUsers:yesterday',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.yesterday, endDate: windows.yesterday }],
          metrics: [{ name: 'totalUsers' }],
          dimensionFilter: {
            notExpression: {
              filter: {
                fieldName: 'pagePath',
                stringFilter: { matchType: 'BEGINS_WITH', value: '/en' },
              },
            },
          },
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:localeEnUsers:last7',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.last7.start, endDate: windows.last7.end }],
          metrics: [{ name: 'totalUsers' }],
          dimensionFilter: {
            filter: {
              fieldName: 'pagePath',
              stringFilter: { matchType: 'BEGINS_WITH', value: '/en' },
            },
          },
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:localePtUsers:last7',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.last7.start, endDate: windows.last7.end }],
          metrics: [{ name: 'totalUsers' }],
          dimensionFilter: {
            notExpression: {
              filter: {
                fieldName: 'pagePath',
                stringFilter: { matchType: 'BEGINS_WITH', value: '/en' },
              },
            },
          },
        }),
      null,
      errors
    ),
    safeRun(
      'ga4:botNoise:last7',
      () =>
        runReport({
          dateRanges: [{ startDate: windows.last7.start, endDate: windows.last7.end }],
          dimensions: [
            { name: 'country' },
            { name: 'city' },
            { name: 'sessionDefaultChannelGroup' },
          ],
          metrics: [{ name: 'sessions' }, { name: 'engagedSessions' }],
          orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
          limit: 50,
        }),
      null,
      errors
    ),
  ]);

  const yesterday = parseGa4OverviewRow(overviewYestRes?.rows?.[0]);
  const dayBefore = parseGa4OverviewRow(overviewPrevDayRes?.rows?.[0]);
  const last7 = parseGa4OverviewRow(overview7dRes?.rows?.[0]);
  const prev7 = parseGa4OverviewRow(overviewPrev7dRes?.rows?.[0]);
  const last28 = windows.isMonday ? parseGa4OverviewRow(overview28dRes?.rows?.[0]) : null;
  const prev28 = windows.isMonday ? parseGa4OverviewRow(overviewPrev28dRes?.rows?.[0]) : null;

  const avg7Daily = {
    totalUsers: round(last7.totalUsers / 7, 1),
    sessions: round(last7.sessions / 7, 1),
    engagedSessions: round(last7.engagedSessions / 7, 1),
    screenPageViews: round(last7.screenPageViews / 7, 1),
    engagementRate: last7.engagementRate,
    averageSessionDuration: last7.averageSessionDuration,
  };

  let suspectedBotSessions = 0;
  const botCitiesMap = new Map();
  for (const r of botNoise7dRes?.rows || []) {
    const country = r.dimensionValues[0]?.value || '';
    const city = r.dimensionValues[1]?.value || '';
    const channel = r.dimensionValues[2]?.value || '';
    const sessions = Math.round(num(r.metricValues[0]?.value));
    const engaged = Math.round(num(r.metricValues[1]?.value));
    const unengaged = Math.max(0, sessions - engaged);
    if (unengaged <= 0) continue;

    const isUsDc =
      channel === 'Direct' &&
      country === 'United States' &&
      US_DATACENTER_CITIES.has(city.toLowerCase());
    const isUnknownDirect = channel === 'Direct' && country === '(not set)';
    if (isUsDc || isUnknownDirect) {
      suspectedBotSessions += unengaged;
      const label = isUsDc ? city : '(not set)';
      botCitiesMap.set(label, (botCitiesMap.get(label) || 0) + unengaged);
    }
  }
  const botNoise7d = {
    suspectedBotSessions,
    totalSessions: last7.sessions,
    sharePct:
      last7.sessions > 0 ? round((suspectedBotSessions / last7.sessions) * 100, 1) : 0,
    cities: [...botCitiesMap.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([city, sessions]) => ({ city, sessions })),
  };

  const mapRows = (res, mapper) => (res?.rows || []).map(mapper);

  const mapChannel = (r) => ({
    channel: r.dimensionValues[0].value,
    sessions: Math.round(num(r.metricValues[0].value)),
    users: Math.round(num(r.metricValues[1].value)),
    engagementRate: round(num(r.metricValues[2].value) * 100, 1),
  });

  const mapSourceMedium = (r) => ({
    sourceMedium: r.dimensionValues[0].value,
    sessions: Math.round(num(r.metricValues[0].value)),
    users: Math.round(num(r.metricValues[1].value)),
    engagementRate: round(num(r.metricValues[2].value) * 100, 1),
  });

  const rawReferrers7d = mapRows(referrers7dRes, (r) => ({
    url: r.dimensionValues[0].value,
    sessions: Math.round(num(r.metricValues[0].value)),
    users: Math.round(num(r.metricValues[1].value)),
  })).filter(
    (r) =>
      r.url &&
      r.url !== '(not set)' &&
      !r.url.includes('agenciavitrineweb.com.br') &&
      !r.url.includes('agenciavitrineweb.vercel.app')
  );

  // AI Radar: combine referrers + sourceMedium matching AI platforms
  const aiMap = new Map();
  const addAiHit = (platform, detail, sessions, users) => {
    const key = `${platform}::${detail}`;
    const prev = aiMap.get(key) || { platform, detail, sessions: 0, users: 0 };
    prev.sessions += sessions;
    prev.users += users;
    aiMap.set(key, prev);
  };

  for (const ref of rawReferrers7d) {
    for (const ai of AI_REFERRER_PATTERNS) {
      if (ai.pattern.test(ref.url)) {
        addAiHit(ai.name, ref.url, ref.sessions, ref.users);
        break;
      }
    }
  }
  const sourceMedium7d = mapRows(sourceMedium7dRes, mapSourceMedium);
  for (const sm of sourceMedium7d) {
    for (const ai of AI_REFERRER_PATTERNS) {
      if (ai.pattern.test(sm.sourceMedium)) {
        // Avoid double counting if already captured via referrer
        const alreadyHas = [...aiMap.values()].some((x) => x.platform === ai.name);
        if (!alreadyHas) {
          addAiHit(ai.name, sm.sourceMedium, sm.sessions, sm.users);
        }
        break;
      }
    }
  }
  const aiRadar7d = [...aiMap.values()].sort((a, b) => b.sessions - a.sessions);

  const utmCampaigns7d = mapRows(campaigns7dRes, (r) => ({
    campaign: r.dimensionValues[0].value,
    sourceMedium: r.dimensionValues[1].value,
    sessions: Math.round(num(r.metricValues[0].value)),
    users: Math.round(num(r.metricValues[1].value)),
  })).filter(
    (c) =>
      c.campaign &&
      !['(direct)', '(not set)', '(organic)', '(referral)', '(none)'].includes(c.campaign)
  );

  const mapPage = (r) => ({
    path: r.dimensionValues[0].value,
    views: Math.round(num(r.metricValues[0].value)),
    users: Math.round(num(r.metricValues[1].value)),
    avgDuration: round(num(r.metricValues[2].value), 1),
    engagementRate: round(num(r.metricValues[3].value) * 100, 1),
    locale: r.dimensionValues[0].value.startsWith('/en') ? 'en' : 'pt',
  });

  const pagesYesterday = mapRows(pagesYestRes, mapPage);
  const pages7d = mapRows(pages7dRes, mapPage);

  const parseSingleUserCount = (res) => {
    const row = res?.rows?.[0];
    return row ? Math.round(num(row.metricValues?.[0]?.value)) : null;
  };

  const summarizeLocale = (pages, dedupUsers = {}, overviewTotalUsers = null) => {
    const pt = { views: 0, users: 0, pages: 0 };
    const en = { views: 0, users: 0, pages: 0 };
    for (const p of pages) {
      const bucket = p.locale === 'en' ? en : pt;
      bucket.views += p.views;
      bucket.users += p.users;
      bucket.pages += 1;
    }
    if (Number.isFinite(dedupUsers.pt)) {
      pt.users = dedupUsers.pt;
    } else if (Number.isFinite(overviewTotalUsers)) {
      pt.users = Math.min(pt.users, overviewTotalUsers);
    }
    if (Number.isFinite(dedupUsers.en)) {
      en.users = dedupUsers.en;
    } else if (Number.isFinite(overviewTotalUsers)) {
      en.users = Math.min(en.users, overviewTotalUsers);
    }
    const totalViews = pt.views + en.views;
    return {
      pt: { ...pt, sharePct: totalViews > 0 ? round((pt.views / totalViews) * 100, 1) : 0 },
      en: { ...en, sharePct: totalViews > 0 ? round((en.views / totalViews) * 100, 1) : 0 },
    };
  };

  const landingPages7d = mapRows(landingPages7dRes, (r) => ({
    path: r.dimensionValues[0].value || '/',
    sessions: Math.round(num(r.metricValues[0].value)),
    users: Math.round(num(r.metricValues[1].value)),
    engagementRate: round(num(r.metricValues[2].value) * 100, 1),
    bounceRate: round(num(r.metricValues[3].value) * 100, 1),
  }));

  const mapDevice = (r) => ({
    device: r.dimensionValues[0].value,
    sessions: Math.round(num(r.metricValues[0].value)),
    users: Math.round(num(r.metricValues[1].value)),
    engagementRate: round(num(r.metricValues[2].value) * 100, 1),
    avgDuration: round(num(r.metricValues[3].value), 1),
  });

  const mapGeo = (r) => ({
    country: r.dimensionValues[0].value,
    region: r.dimensionValues[1].value,
    city: r.dimensionValues[2].value,
    users: Math.round(num(r.metricValues[0].value)),
    sessions: Math.round(num(r.metricValues[1].value)),
    engagementRate: round(num(r.metricValues[2].value) * 100, 1),
  });

  const mapEventCounts = (res) => {
    const byName = Object.fromEntries(TRACKED_KEY_EVENTS.map((e) => [e, { count: 0, users: 0 }]));
    for (const r of res?.rows || []) {
      const name = r.dimensionValues[0].value;
      byName[name] = {
        count: Math.round(num(r.metricValues[0].value)),
        users: Math.round(num(r.metricValues[1].value)),
      };
    }
    const totalConversions = Object.entries(byName)
      .filter(([name]) => CONVERSION_EVENTS.has(name))
      .reduce((acc, [, v]) => acc + v.count, 0);
    return { byName, totalConversions };
  };

  const eventsYesterday = mapEventCounts(eventsYestRes);
  const events7d = mapEventCounts(events7dRes);
  const eventsDetail7d = mapRows(eventsDetail7dRes, (r) => ({
    eventName: r.dimensionValues[0].value,
    pagePath: r.dimensionValues[1].value,
    sourceMedium: r.dimensionValues[2].value,
    count: Math.round(num(r.metricValues[0].value)),
  }));

  return {
    propertyId,
    overview: {
      yesterday,
      dayBefore,
      avg7Daily,
      last7,
      prev7,
      last28,
      prev28,
      botNoise7d,
      deltas: {
        usersVsDayBefore: calcDeltaPct(yesterday.totalUsers, dayBefore.totalUsers),
        usersVsAvg7: calcDeltaPct(yesterday.totalUsers, avg7Daily.totalUsers),
        sessionsVsDayBefore: calcDeltaPct(yesterday.sessions, dayBefore.sessions),
        sessionsVsAvg7: calcDeltaPct(yesterday.sessions, avg7Daily.sessions),
        viewsVsDayBefore: calcDeltaPct(yesterday.screenPageViews, dayBefore.screenPageViews),
        viewsVsAvg7: calcDeltaPct(yesterday.screenPageViews, avg7Daily.screenPageViews),
        sessions7dVsPrev7d: calcDeltaPct(last7.sessions, prev7.sessions),
        users7dVsPrev7d: calcDeltaPct(last7.totalUsers, prev7.totalUsers),
        users28dVsPrev28d:
          last28 && prev28 ? calcDeltaPct(last28.totalUsers, prev28.totalUsers) : null,
        sessions28dVsPrev28d:
          last28 && prev28 ? calcDeltaPct(last28.sessions, prev28.sessions) : null,
      },
    },
    acquisition: {
      channelsYesterday: mapRows(channelsYestRes, mapChannel),
      channels7d: mapRows(channels7dRes, mapChannel),
      sourceMediumYesterday: mapRows(sourceMediumYestRes, mapSourceMedium),
      sourceMedium7d,
      referrers7d: rawReferrers7d.slice(0, 10),
      utmCampaigns7d,
      aiRadar7d,
    },
    behavior: {
      pagesYesterday,
      pages7d,
      localeSplitYesterday: summarizeLocale(
        pagesYesterday,
        {
          pt: parseSingleUserCount(localePtUsersYestRes),
          en: parseSingleUserCount(localeEnUsersYestRes),
        },
        yesterday.totalUsers
      ),
      localeSplit7d: summarizeLocale(
        pages7d,
        {
          pt: parseSingleUserCount(localePtUsers7dRes),
          en: parseSingleUserCount(localeEnUsers7dRes),
        },
        last7.totalUsers
      ),
      landingPages7d,
      devicesYesterday: mapRows(devicesYestRes, mapDevice),
      devices7d: mapRows(devices7dRes, mapDevice),
      browsers7d: mapRows(browsers7dRes, (r) => ({
        browser: r.dimensionValues[0].value,
        sessions: Math.round(num(r.metricValues[0].value)),
        users: Math.round(num(r.metricValues[1].value)),
      })),
    },
    geography: {
      yesterday: mapRows(geoYestRes, mapGeo),
      last7: mapRows(geo7dRes, mapGeo),
    },
    conversions: {
      yesterday: {
        ...eventsYesterday,
        conversionRatePct:
          yesterday.sessions > 0
            ? round((eventsYesterday.totalConversions / yesterday.sessions) * 100, 2)
            : 0,
      },
      last7: {
        ...events7d,
        conversionRatePct:
          last7.sessions > 0 ? round((events7d.totalConversions / last7.sessions) * 100, 2) : 0,
      },
      detail7d: eventsDetail7d,
    },
  };
}

function summarizeGscRows(rows) {
  if (!rows || rows.length === 0) {
    return { clicks: 0, impressions: 0, ctr: 0, position: 0 };
  }
  const clicks = rows.reduce((s, r) => s + num(r.clicks), 0);
  const impressions = rows.reduce((s, r) => s + num(r.impressions), 0);
  const weightedPos = rows.reduce((s, r) => s + num(r.position) * num(r.impressions), 0);
  return {
    clicks: Math.round(clicks),
    impressions: Math.round(impressions),
    ctr: impressions > 0 ? round((clicks / impressions) * 100, 2) : 0,
    position: impressions > 0 ? round(weightedPos / impressions, 1) : 0,
  };
}

async function collectGsc(auth, windows, errors) {
  const searchconsole = google.searchconsole({ version: 'v1', auth });

  const queryGsc = (requestBody) =>
    searchconsole.searchanalytics
      .query({
        siteUrl: GSC_SITE_URL,
        requestBody: { dataState: 'all', ...requestBody },
      })
      .then((r) => r.data.rows || []);

  const [
    recentDates,
    totals7dRows,
    totalsPrev7dRows,
    totals28dRows,
    totalsPrev28dRows,
    queries7dRaw,
    queriesPrev7dRaw,
    pages7dRaw,
    countries7dRaw,
    devices7dRaw,
    sitemapsRes,
  ] = await Promise.all([
    safeRun(
      'gsc:recentDates',
      () =>
        queryGsc({
          startDate: windows.gscFreshLookup.start,
          endDate: windows.gscFreshLookup.end,
          dimensions: ['date'],
          rowLimit: 10,
        }),
      [],
      errors
    ),
    safeRun(
      'gsc:totals7d',
      () => queryGsc({ startDate: windows.last7.start, endDate: windows.last7.end, rowLimit: 1 }),
      [],
      errors
    ),
    safeRun(
      'gsc:totalsPrev7d',
      () => queryGsc({ startDate: windows.prev7.start, endDate: windows.prev7.end, rowLimit: 1 }),
      [],
      errors
    ),
    windows.isMonday
      ? safeRun(
          'gsc:totals28d',
          () =>
            queryGsc({ startDate: windows.last28.start, endDate: windows.last28.end, rowLimit: 1 }),
          [],
          errors
        )
      : Promise.resolve([]),
    windows.isMonday
      ? safeRun(
          'gsc:totalsPrev28d',
          () =>
            queryGsc({ startDate: windows.prev28.start, endDate: windows.prev28.end, rowLimit: 1 }),
          [],
          errors
        )
      : Promise.resolve([]),
    safeRun(
      'gsc:queries7d',
      () =>
        queryGsc({
          startDate: windows.last7.start,
          endDate: windows.last7.end,
          dimensions: ['query'],
          rowLimit: 50,
        }),
      [],
      errors
    ),
    safeRun(
      'gsc:queriesPrev7d',
      () =>
        queryGsc({
          startDate: windows.prev7.start,
          endDate: windows.prev7.end,
          dimensions: ['query'],
          rowLimit: 100,
        }),
      [],
      errors
    ),
    safeRun(
      'gsc:pages7d',
      () =>
        queryGsc({
          startDate: windows.last7.start,
          endDate: windows.last7.end,
          dimensions: ['page'],
          rowLimit: 20,
        }),
      [],
      errors
    ),
    safeRun(
      'gsc:countries7d',
      () =>
        queryGsc({
          startDate: windows.last7.start,
          endDate: windows.last7.end,
          dimensions: ['country'],
          rowLimit: 12,
        }),
      [],
      errors
    ),
    safeRun(
      'gsc:devices7d',
      () =>
        queryGsc({
          startDate: windows.last7.start,
          endDate: windows.last7.end,
          dimensions: ['device'],
          rowLimit: 5,
        }),
      [],
      errors
    ),
    safeRun(
      'gsc:sitemaps',
      () => searchconsole.sitemaps.list({ siteUrl: GSC_SITE_URL }).then((r) => r.data.sitemap || []),
      [],
      errors
    ),
  ]);

  // Identify latest available date with data from GSC
  const sortedDates = [...recentDates].sort((a, b) => (a.keys[0] < b.keys[0] ? 1 : -1));
  const latestDayRow = sortedDates[0] || null;
  const latestDayDate = latestDayRow?.keys?.[0] || null;
  const latestDayStats = latestDayRow
    ? {
        date: latestDayDate,
        clicks: Math.round(num(latestDayRow.clicks)),
        impressions: Math.round(num(latestDayRow.impressions)),
        ctr: round(num(latestDayRow.ctr) * 100, 2),
        position: round(num(latestDayRow.position), 1),
      }
    : { date: null, clicks: 0, impressions: 0, ctr: 0, position: 0 };

  // Fetch queries specifically for the latest available GSC day
  const latestDayQueriesRaw = latestDayDate
    ? await safeRun(
        'gsc:queriesLatestDay',
        () =>
          queryGsc({
            startDate: latestDayDate,
            endDate: latestDayDate,
            dimensions: ['query'],
            rowLimit: 15,
          }),
        [],
        errors
      )
    : [];

  const mapQueryRow = (r) => ({
    query: r.keys[0],
    clicks: Math.round(num(r.clicks)),
    impressions: Math.round(num(r.impressions)),
    ctr: round(num(r.ctr) * 100, 2),
    position: round(num(r.position), 1),
  });

  const queries7d = queries7dRaw.map(mapQueryRow).sort((a, b) => b.impressions - a.impressions);
  const queriesLatestDay = latestDayQueriesRaw
    .map(mapQueryRow)
    .sort((a, b) => b.impressions - a.impressions);

  const prevQuerySet = new Set(queriesPrev7dRaw.map((r) => r.keys[0].toLowerCase()));
  const newQueries7d = queries7d
    .filter((q) => !prevQuerySet.has(q.query.toLowerCase()))
    .slice(0, 10);

  // Quick-win opportunities: positions 4..20 with impressions and low CTR (< 3.5%)
  const quickWins7d = queries7d
    .filter((q) => q.position >= 4 && q.position <= 20 && q.impressions >= 2 && q.ctr < 3.5)
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 8);

  const pages7d = pages7dRaw
    .map((r) => ({
      url: r.keys[0],
      path: r.keys[0].replace(SITE_ORIGIN, '') || '/',
      clicks: Math.round(num(r.clicks)),
      impressions: Math.round(num(r.impressions)),
      ctr: round(num(r.ctr) * 100, 2),
      position: round(num(r.position), 1),
    }))
    .sort((a, b) => b.impressions - a.impressions);

  const countries7d = countries7dRaw
    .map((r) => ({
      countryCode: r.keys[0].toUpperCase(),
      clicks: Math.round(num(r.clicks)),
      impressions: Math.round(num(r.impressions)),
      ctr: round(num(r.ctr) * 100, 2),
      position: round(num(r.position), 1),
    }))
    .sort((a, b) => b.impressions - a.impressions);

  const devices7d = devices7dRaw.map((r) => ({
    device: r.keys[0],
    clicks: Math.round(num(r.clicks)),
    impressions: Math.round(num(r.impressions)),
    ctr: round(num(r.ctr) * 100, 2),
    position: round(num(r.position), 1),
  }));

  const sitemaps = sitemapsRes.map((sm) => ({
    path: sm.path,
    lastDownloaded: sm.lastDownloaded || null,
    isPending: Boolean(sm.isPending),
    errors: num(sm.errors),
    warnings: num(sm.warnings),
    submitted: (sm.contents || []).reduce((acc, c) => acc + num(c.submitted), 0),
    indexed: (sm.contents || []).reduce((acc, c) => acc + num(c.indexed), 0),
  }));

  const last7 = summarizeGscRows(totals7dRows);
  const prev7 = summarizeGscRows(totalsPrev7dRows);
  const last28 = windows.isMonday ? summarizeGscRows(totals28dRows) : null;
  const prev28 = windows.isMonday ? summarizeGscRows(totalsPrev28dRows) : null;

  return {
    siteUrl: GSC_SITE_URL,
    latestDay: latestDayStats,
    last7,
    prev7,
    last28,
    prev28,
    deltas: {
      clicks7dVsPrev7d: calcDeltaPct(last7.clicks, prev7.clicks),
      impressions7dVsPrev7d: calcDeltaPct(last7.impressions, prev7.impressions),
      clicks28dVsPrev28d:
        last28 && prev28 ? calcDeltaPct(last28.clicks, prev28.clicks) : null,
      impressions28dVsPrev28d:
        last28 && prev28 ? calcDeltaPct(last28.impressions, prev28.impressions) : null,
    },
    queriesLatestDay: queriesLatestDay.slice(0, 12),
    queries7d: queries7d.slice(0, 15),
    newQueries7d,
    quickWins7d,
    pages7d: pages7d.slice(0, 12),
    countries7d: countries7d.slice(0, 10),
    devices7d,
    sitemaps,
  };
}

async function checkEndpoint(endpoint) {
  const start = Date.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(endpoint.url, {
      method: endpoint.method,
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'User-Agent': 'VitrineWeb-DailyReport/1.0' },
    });
    const ttfbMs = Date.now() - start;
    return {
      label: endpoint.label,
      url: endpoint.url,
      status: res.status,
      ok: res.status >= 200 && res.status < 400,
      ttfbMs,
    };
  } catch (err) {
    return {
      label: endpoint.label,
      url: endpoint.url,
      status: 0,
      ok: false,
      ttfbMs: Date.now() - start,
      error: err?.name === 'AbortError' ? 'Timeout (8s)' : err?.message || 'Erro de rede',
    };
  } finally {
    clearTimeout(timer);
  }
}

async function checkPageSpeed(url, strategy = 'mobile') {
  const apiKey = process.env.PAGESPEED_API_KEY?.trim();
  const params = new URLSearchParams({
    url,
    strategy,
  });
  params.append('category', 'performance');
  params.append('category', 'seo');
  params.append('category', 'accessibility');
  if (apiKey) params.set('key', apiKey);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 38000);
  try {
    const res = await fetch(
      `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${params.toString()}`,
      { signal: controller.signal }
    );
    if (!res.ok) {
      return {
        available: false,
        strategy,
        reason: res.status === 429 ? 'Cota pública PSI atingida (configure PAGESPEED_API_KEY opcional)' : `HTTP ${res.status}`,
      };
    }
    const data = await res.json();
    const cats = data?.lighthouseResult?.categories || {};
    const audits = data?.lighthouseResult?.audits || {};
    return {
      available: true,
      strategy,
      performance: cats.performance?.score != null ? Math.round(cats.performance.score * 100) : null,
      seo: cats.seo?.score != null ? Math.round(cats.seo.score * 100) : null,
      accessibility:
        cats.accessibility?.score != null ? Math.round(cats.accessibility.score * 100) : null,
      lcp: audits['largest-contentful-paint']?.displayValue || null,
      cls: audits['cumulative-layout-shift']?.displayValue || null,
      fcp: audits['first-contentful-paint']?.displayValue || null,
    };
  } catch (err) {
    return {
      available: false,
      strategy,
      reason: err?.name === 'AbortError' ? 'Timeout PSI (38s)' : err?.message || 'Indisponível',
    };
  } finally {
    clearTimeout(timer);
  }
}

async function collectHealth() {
  const [endpoints, psiMobile] = await Promise.all([
    Promise.all(HEALTH_ENDPOINTS.map(checkEndpoint)),
    checkPageSpeed(`${SITE_ORIGIN}/`, 'mobile'),
  ]);

  const allOk = endpoints.every((e) => e.ok);
  const avgTtfbMs = Math.round(
    endpoints.reduce((acc, e) => acc + e.ttfbMs, 0) / Math.max(endpoints.length, 1)
  );

  return {
    allOk,
    avgTtfbMs,
    endpoints,
    pageSpeedMobile: psiMobile,
  };
}

/**
 * Collects the full daily report payload from GA4, Google Search Console, and Technical Health.
 */
export async function collectReportData(windows) {
  const errors = [];
  let auth = null;

  try {
    auth = createGoogleAuth();
  } catch (err) {
    errors.push({ source: 'google-auth', message: err.message });
  }

  const [ga4, gsc, health] = await Promise.all([
    auth ? collectGa4(auth, windows, errors) : Promise.resolve(null),
    auth ? collectGsc(auth, windows, errors) : Promise.resolve(null),
    collectHealth(),
  ]);

  return {
    meta: {
      brand: 'Vitrine Web',
      siteOrigin: SITE_ORIGIN,
      schemaVersion: '1.0.0',
      windows,
      errors,
    },
    ga4,
    gsc,
    health,
  };
}
