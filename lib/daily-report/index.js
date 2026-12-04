import { buildReportWindows } from './dates.js';
import { collectReportData } from './collector.js';
import { generateInsights } from './insights.js';
import { buildEmailSubject, renderEmailHtml, renderEmailText } from './renderer.js';
import { sendDailyReportEmail } from './mailer.js';

/**
 * Generates and optionally sends the full Vitrine Web daily performance report.
 */
export async function runDailyPerformanceReport({
  now = new Date(),
  overrideToday = null,
  forceMonday = false,
  send = true,
} = {}) {
  const windows = buildReportWindows(now, overrideToday);
  if (forceMonday) {
    windows.isMonday = true;
  }

  const report = await collectReportData(windows);
  const insights = generateInsights(report);
  report.insights = insights;

  const subject = buildEmailSubject(report);
  const html = renderEmailHtml(report, insights);
  const text = renderEmailText(report, insights);

  let delivery = null;
  if (send) {
    delivery = await sendDailyReportEmail({ subject, html, text, report });
  }

  return {
    windows,
    subject,
    insightsCount: insights.length,
    errorsCount: report.meta.errors.length,
    delivery,
    report,
    html,
    text,
  };
}
