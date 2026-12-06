import { Resend } from 'resend';

const ALLOWED_ORIGINS = [
  'https://hazan-fences.co.il',
  'https://www.hazan-fences.co.il',
  'https://hazan-fences.vercel.app',
  'http://localhost:5173',
  'http://localhost:3000',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function escapeHtml(str, maxLength = 1000) {
  return String(str || '')
    .trim()
    .slice(0, maxLength)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function applyCors(req, res) {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  } else {
    res.setHeader('Access-Control-Allow-Origin', 'https://hazan-fences.co.il');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

export function validateEmail(email) {
  const cleaned = String(email || '').trim();
  if (!cleaned) return { valid: true, value: undefined };
  if (cleaned.length > 254 || !EMAIL_REGEX.test(cleaned)) {
    return { valid: false, value: undefined };
  }
  return { valid: true, value: cleaned };
}

export function validatePhone(phone) {
  const cleaned = String(phone || '').trim();
  const digits = cleaned.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export async function sendLeadEmail({ replyTo, subject, html }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('CRITICAL: RESEND_API_KEY environment variable is missing.');
    return { ok: false, status: 500, error: 'שירות שליחת ההודעות אינו זמין כרגע. אנא צרו קשר בטלפון.' };
  }

  const toEmail = process.env.NOTIFY_EMAIL || 'info@hazan-fences.co.il';
  const fromEmail = process.env.FROM_EMAIL || 'onboarding@resend.dev';

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: `חזן גדרות <${fromEmail}>`,
    to: [toEmail],
    replyTo: replyTo || undefined,
    subject,
    html,
  });

  if (error) {
    console.error('Resend API returned error:', error);
    return { ok: false, status: 502, error: 'לא ניתן לשלוח את ההודעה כרגע. אנא נסו שוב או פנו טלפונית.' };
  }

  return { ok: true };
}
