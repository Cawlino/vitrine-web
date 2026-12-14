const DEFAULT_TO_EMAIL = 'danielbgomes11@gmail.com,nfigueiredobalbo@gmail.com';
const DEFAULT_FROM_EMAIL = 'Vitrine Web <contact@agenciavitrineweb.com.br>';

function parseRecipients(raw) {
  return String(raw || DEFAULT_TO_EMAIL)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

/**
 * Sends the daily report email via Resend with the full JSON snapshot attached.
 */
export async function sendDailyReportEmail({ subject, html, text, report }) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('RESEND_API_KEY não configurada no ambiente.');
  }

  const from = process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;
  const to = parseRecipients(process.env.REPORT_TO_EMAIL || process.env.LEAD_TO_EMAIL);
  const filename = `vitrine-web-report-${report.meta.windows.yesterday}.json`;
  const jsonContent = JSON.stringify(report, null, 2);
  const attachmentBase64 = Buffer.from(jsonContent, 'utf8').toString('base64');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to,
      subject,
      html,
      text,
      attachments: [
        {
          filename,
          content: attachmentBase64,
        },
      ],
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Resend API HTTP ${res.status}: ${errText}`);
  }

  const data = await res.json();
  return {
    id: data.id || null,
    to,
    from,
    subject,
    filename,
    attachmentBytes: Buffer.byteLength(jsonContent, 'utf8'),
  };
}
