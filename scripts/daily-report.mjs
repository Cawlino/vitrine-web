import fs from 'fs';
import os from 'os';
import path from 'path';
import { runDailyPerformanceReport } from '../lib/daily-report/index.js';

const args = new Set(process.argv.slice(2));
const shouldSend = args.has('--send');
const forceMonday = args.has('--monday');

async function main() {
  console.log('==========================================================');
  console.log('📊 VITRINE WEB — DAILY PERFORMANCE REPORT CLI');
  console.log(`   Modo: ${shouldSend ? 'ENVIO REAL (Resend)' : 'DRY-RUN (Preview local)'}${forceMonday ? ' | Edição Segunda-feira' : ''}`);
  console.log('==========================================================\n');

  const result = await runDailyPerformanceReport({
    send: shouldSend,
    forceMonday,
  });

  const outDir = path.join(os.tmpdir(), 'vitrine-web-reports');
  fs.mkdirSync(outDir, { recursive: true });
  const htmlPath = path.join(outDir, `report-${result.windows.yesterday}.html`);
  const jsonPath = path.join(outDir, `report-${result.windows.yesterday}.json`);

  fs.writeFileSync(htmlPath, result.html, 'utf8');
  fs.writeFileSync(jsonPath, JSON.stringify(result.report, null, 2), 'utf8');

  console.log(`📧 Assunto:   ${result.subject}`);
  console.log(`📅 Referência: ${result.windows.yesterdayEditorial}`);
  console.log(`💡 Insights:  ${result.insightsCount}`);
  console.log(`⚠️ Avisos API: ${result.errorsCount}`);
  console.log(`📄 Preview HTML: ${htmlPath}`);
  console.log(`📦 Snapshot JSON: ${jsonPath}`);

  if (result.delivery) {
    console.log(`\n✅ E-mail enviado com sucesso!`);
    console.log(`   ID Resend:  ${result.delivery.id}`);
    console.log(`   Para:       ${result.delivery.to.join(', ')}`);
    console.log(`   Anexo:      ${result.delivery.filename} (${result.delivery.attachmentBytes} bytes)`);
  } else {
    console.log('\nℹ️ Modo dry-run concluído. Use `npm run report:daily -- --send` para disparar por e-mail.');
  }
}

main().catch((err) => {
  console.error('❌ Falha ao gerar relatório diário:', err);
  process.exit(1);
});
