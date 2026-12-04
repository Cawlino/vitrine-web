import { google } from 'googleapis';
import fs from 'fs';
import path from 'path';
import { INDEXNOW_KEY, SITE_ORIGIN, getCanonicalUrl, routesManifest } from '../src/seo/routesManifest.js';

const KEY_FILE = path.resolve('google-credentials.json');
const SITE_URL = `${SITE_ORIGIN}/`;

async function pingIndexNow(urlList) {
  console.log(`🚀 Enviando ${urlList.length} URLs para IndexNow (Bing + ChatGPT Search + Yandex)...`);
  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: 'agenciavitrineweb.com.br',
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_ORIGIN}/${INDEXNOW_KEY}.txt`,
        urlList,
      }),
    });
    console.log(`   IndexNow HTTP ${res.status} (${res.ok ? 'Aceito' : 'Aviso'})`);
    if (!res.ok) {
      const txt = await res.text();
      console.log(`   Detalhe: ${txt.slice(0, 300)}`);
    }
  } catch (err) {
    console.log(`   ⚠️ Falha ao notificar IndexNow: ${err.message}`);
  }
}

async function queryGa4IfConfigured(auth) {
  const propertyId = process.env.GA4_PROPERTY_ID || '567391074';
  if (!propertyId) {
    console.log('\nℹ️ GA4_PROPERTY_ID não definido no ambiente — pulando leitura da API do GA4.');
    return;
  }
  console.log(`\n📈 Consultando Google Analytics 4 (Propriedade ${propertyId}, últimos 30 dias)...`);
  try {
    const analyticsdata = google.analyticsdata({ version: 'v1beta', auth });
    const res = await analyticsdata.properties.runReport({
      property: `properties/${propertyId}`,
      requestBody: {
        dateRanges: [{ startDate: '30daysAgo', endDate: 'today' }],
        dimensions: [{ name: 'sessionSourceMedium' }],
        metrics: [{ name: 'sessions' }, { name: 'totalUsers' }, { name: 'eventCount' }],
        limit: 15,
      },
    });
    const rows = res.data.rows || [];
    if (rows.length === 0) {
      console.log('   Nenhuma sessão registrada no GA4 ainda.');
    } else {
      rows.forEach((r) => {
        console.log(
          `   - ${r.dimensionValues[0].value}: ${r.metricValues[0].value} sessões | ${r.metricValues[1].value} usuários | ${r.metricValues[2].value} eventos`
        );
      });
    }
  } catch (err) {
    console.log(`   ⚠️ GA4 API indisponível: ${err.message}`);
  }
}

async function main() {
  console.log('==========================================================');
  console.log('🤖 VITRINE WEB — SEO & GEO SYNC (GSC + INDEXNOW + GA4)');
  console.log('==========================================================\n');

  const urlList = routesManifest.map((r) => getCanonicalUrl(r.path));

  // 1. IndexNow (Bing / ChatGPT Search)
  await pingIndexNow(urlList);

  if (!fs.existsSync(KEY_FILE)) {
    console.log(`\n⚠️ ${KEY_FILE} não encontrado — pulando Google Search Console API.`);
    return;
  }

  const auth = new google.auth.GoogleAuth({
    keyFile: KEY_FILE,
    scopes: [
      'https://www.googleapis.com/auth/webmasters',
      'https://www.googleapis.com/auth/analytics.readonly',
    ],
  });
  const searchconsole = google.searchconsole({ version: 'v1', auth });

  // 2. Submit updated Sitemap to Google Search Console
  console.log('\n📤 Enviando sitemap.xml atualizado (36 URLs PT + EN) ao Google Search Console...');
  await searchconsole.sitemaps.submit({
    siteUrl: SITE_URL,
    feedpath: `${SITE_ORIGIN}/sitemap.xml`,
  });
  const sitemapsRes = await searchconsole.sitemaps.list({ siteUrl: SITE_URL });
  (sitemapsRes.data.sitemap || []).forEach((sm) => {
    console.log(`   - ${sm.path} | Último download: ${sm.lastDownloaded || 'Em fila'} | Erros: ${sm.errors || 0}`);
  });

  // 3. Performance summary by Country & Top Queries (last 30 days)
  const today = new Date();
  const start = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const end = today.toISOString().split('T')[0];

  const [byCountry, byPage] = await Promise.all([
    searchconsole.searchanalytics.query({
      siteUrl: SITE_URL,
      requestBody: { startDate: start, endDate: end, dimensions: ['country'], rowLimit: 10 },
    }),
    searchconsole.searchanalytics.query({
      siteUrl: SITE_URL,
      requestBody: { startDate: start, endDate: end, dimensions: ['page'], rowLimit: 20 },
    }),
  ]);

  console.log(`\n🌍 Desempenho por País (${start} a ${end}):`);
  (byCountry.data.rows || []).forEach((r) => {
    console.log(`   - ${r.keys[0].toUpperCase()}: ${r.clicks} cliques | ${r.impressions} imp | Pos ${r.position.toFixed(1)}`);
  });

  console.log(`\n📄 Top Páginas (${start} a ${end}):`);
  (byPage.data.rows || []).forEach((r) => {
    console.log(`   - ${r.keys[0]}: ${r.clicks} cliques | ${r.impressions} imp | Pos ${r.position.toFixed(1)}`);
  });

  await queryGa4IfConfigured(auth);
  console.log('\n✅ Sincronização concluída!');
}

main().catch((err) => {
  console.error('❌ Erro no seo-sync:', err);
  process.exit(1);
});
