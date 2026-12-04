const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitize(value, maxLen = 1000) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};

    // Honeypot check: silently succeed so bots think submission worked
    if (sanitize(body.website, 200)) {
      return res.status(200).json({ ok: true, mode: 'accepted' });
    }

    const locale = sanitize(body.locale, 10) === 'en' ? 'en' : 'pt';
    const name = sanitize(body.name, 120);
    const email = sanitize(body.email, 160);
    const company = sanitize(body.company, 160);
    const service = sanitize(body.service, 120);
    const budgetTier = sanitize(body.budgetTier, 80);
    const timeline = sanitize(body.timeline, 80);
    const message = sanitize(body.message, 2500);
    const sourceUrl = sanitize(body.sourceUrl, 500);
    const utm = body.utm && typeof body.utm === 'object' ? body.utm : {};

    if (!name || name.length < 2) {
      return res.status(400).json({
        ok: false,
        error: locale === 'en' ? 'Please enter your name.' : 'Por favor, informe seu nome.',
      });
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return res.status(400).json({
        ok: false,
        error: locale === 'en' ? 'Please enter a valid work email.' : 'Por favor, informe um e-mail válido.',
      });
    }

    if (locale === 'en' && !budgetTier) {
      return res.status(400).json({
        ok: false,
        error: 'Please select an estimated budget range.',
      });
    }

    if (!message || message.length < 10) {
      return res.status(400).json({
        ok: false,
        error:
          locale === 'en'
            ? 'Please share a brief overview of your project (at least 10 characters).'
            : 'Conte brevemente sobre o projeto (mínimo de 10 caracteres).',
      });
    }

    const toEmail = process.env.LEAD_TO_EMAIL || 'danielbgomes11@gmail.com';
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'Vitrine Web <onboarding@resend.dev>';
    const resendApiKey = process.env.RESEND_API_KEY;

    const subject =
      locale === 'en'
        ? `[Vitrine Web Global Lead] ${name}${company ? ` (${company})` : ''} — ${budgetTier || 'Custom'}`
        : `[Vitrine Web Lead BR] ${name}${company ? ` (${company})` : ''} — ${service || 'Projeto'}`;

    const utmSummary = [
      utm.utm_source && `source=${sanitize(utm.utm_source, 80)}`,
      utm.utm_medium && `medium=${sanitize(utm.utm_medium, 80)}`,
      utm.utm_campaign && `campaign=${sanitize(utm.utm_campaign, 80)}`,
      utm.referrer && `referrer=${sanitize(utm.referrer, 200)}`,
    ]
      .filter(Boolean)
      .join(' | ');

    const plainText = [
      `New lead from Vitrine Web (${locale.toUpperCase()})`,
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : null,
      service ? `Service: ${service}` : null,
      budgetTier ? `Budget Tier: ${budgetTier}` : null,
      timeline ? `Timeline: ${timeline}` : null,
      sourceUrl ? `Page: ${sourceUrl}` : null,
      utmSummary ? `Attribution: ${utmSummary}` : null,
      '',
      'Project Brief:',
      message,
    ]
      .filter((line) => line !== null)
      .join('\n');

    const htmlBody = `
      <div style="font-family:Inter,Arial,sans-serif;max-width:620px;margin:0 auto;color:#0f172a;">
        <h2 style="margin:0 0 12px;">${escapeHtml(subject)}</h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:16px;">
          <tr><td style="padding:6px 0;color:#475569;width:130px;"><strong>Name</strong></td><td>${escapeHtml(name)}</td></tr>
          <tr><td style="padding:6px 0;color:#475569;"><strong>Email</strong></td><td><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          ${company ? `<tr><td style="padding:6px 0;color:#475569;"><strong>Company</strong></td><td>${escapeHtml(company)}</td></tr>` : ''}
          ${service ? `<tr><td style="padding:6px 0;color:#475569;"><strong>Service</strong></td><td>${escapeHtml(service)}</td></tr>` : ''}
          ${budgetTier ? `<tr><td style="padding:6px 0;color:#475569;"><strong>Budget</strong></td><td><strong>${escapeHtml(budgetTier)}</strong></td></tr>` : ''}
          ${timeline ? `<tr><td style="padding:6px 0;color:#475569;"><strong>Timeline</strong></td><td>${escapeHtml(timeline)}</td></tr>` : ''}
          ${sourceUrl ? `<tr><td style="padding:6px 0;color:#475569;"><strong>Page</strong></td><td>${escapeHtml(sourceUrl)}</td></tr>` : ''}
          ${utmSummary ? `<tr><td style="padding:6px 0;color:#475569;"><strong>Attribution</strong></td><td>${escapeHtml(utmSummary)}</td></tr>` : ''}
        </table>
        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px;white-space:pre-wrap;font-size:14px;">${escapeHtml(message)}</div>
      </div>
    `;

    const waText = encodeURIComponent(
      locale === 'en'
        ? `Hi Vitrine Web! I'm ${name}${company ? ` from ${company}` : ''}. Service: ${service || 'Custom Software'}. Budget: ${budgetTier}. ${message.slice(0, 300)}`
        : `Olá Vitrine Web! Sou ${name}${company ? ` (${company})` : ''}. Interesse: ${service || 'Projeto'}. ${message.slice(0, 300)}`
    );
    const whatsappUrl = `https://wa.me/554488680905?text=${waText}`;
    const mailtoUrl = `mailto:contact@agenciavitrineweb.com.br?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(plainText)}`;

    if (!resendApiKey) {
      return res.status(200).json({
        ok: true,
        mode: 'fallback',
        whatsappUrl,
        mailtoUrl,
      });
    }

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text: plainText,
        html: htmlBody,
      }),
    });

    if (!resendRes.ok) {
      const errText = await resendRes.text();
      console.error('Resend API error:', resendRes.status, errText);
      return res.status(200).json({
        ok: true,
        mode: 'fallback',
        whatsappUrl,
        mailtoUrl,
      });
    }

    const data = await resendRes.json();
    return res.status(200).json({
      ok: true,
      mode: 'email_sent',
      id: data.id || null,
      whatsappUrl,
    });
  } catch (err) {
    console.error('Lead API error:', err);
    return res.status(400).json({ ok: false, error: 'Invalid request payload.' });
  }
}
