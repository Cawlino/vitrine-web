import { handleSchedule } from '@vercel/schedules';
import { runDailyPerformanceReport } from '../../lib/daily-report/index.js';

const completedExecutions = new Set();

export const POST = handleSchedule(async (metadata) => {
  if (metadata?.executionId && completedExecutions.has(metadata.executionId)) {
    console.log(
      `[daily-report] Skipping duplicate delivery for executionId=${metadata.executionId}`
    );
    return;
  }

  console.log(
    `[daily-report] Starting schedule="${metadata?.name}" executionId="${metadata?.executionId}" scheduledAt="${metadata?.scheduledAt?.toISOString?.() || 'manual'}"`
  );

  const result = await runDailyPerformanceReport({ send: true });

  if (metadata?.executionId) {
    completedExecutions.add(metadata.executionId);
  }

  console.log(
    `[daily-report] Sent successfully id=${result.delivery?.id} to=${result.delivery?.to?.join(',')} subject="${result.subject}" insights=${result.insightsCount} apiErrors=${result.errorsCount} jsonBytes=${result.delivery?.attachmentBytes}`
  );
});
