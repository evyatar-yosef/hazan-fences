import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const TO_EMAIL = process.env.NOTIFY_EMAIL || 'info@hazan-fences.co.il';
// כתובת השליחה של Resend — עובדת בלי אימות דומיין
const FROM_EMAIL = 'onboarding@resend.dev';

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const ALLOWED_ORIGINS = [
  'https://hazan-fences.co.il',
  'https://www.hazan-fences.co.il',
  'http://localhost:5173',
  'http://localhost:3000'
];

export default async function handler(req, res) {
  // CORS Protection
  const origin = req.headers.origin;
  if (ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  } else {
    res.setHeader('Access-Control-Allow-Origin', 'https://hazan-fences.co.il');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const {
    name, phone, email,
    project_type, length, start_date, end_date, location,
    notes, form_source, fax
  } = req.body;

  // Honeypot spam check
  if (fax) {
    console.log('Spam detected via honeypot field');
    return res.status(200).json({ success: true, spam: true });
  }

  if (!name || !phone) {
    return res.status(400).json({ error: 'שם וטלפון הם שדות חובה' });
  }

  // Sanitize user input to prevent XSS
  const safeName = escapeHtml(name);
  const safePhone = escapeHtml(phone);
  const safeEmail = escapeHtml(email);
  const safeProjectType = escapeHtml(project_type);
  const safeLength = escapeHtml(length);
  const safeStartDate = escapeHtml(start_date);
  const safeEndDate = escapeHtml(end_date);
  const safeLocation = escapeHtml(location);
  const safeNotes = escapeHtml(notes);

  const isRental = form_source === 'rental';
  const subject = isRental
    ? `🏗️ בקשת השכרה — ${safeName} | ${safeLength ? safeLength + ' מ׳' : ''}`
    : `📋 בקשה להצעת מחיר — ${safeName}`;

  // Check if API Key exists
  if (!process.env.RESEND_API_KEY) {
    console.error('CRITICAL: RESEND_API_KEY environment variable is missing in Vercel!');
    return res.status(500).json({ error: 'שרת המיילים לא מוגדר ב-Vercel (חסר RESEND_API_KEY)' });
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: `חזן גדרות <${FROM_EMAIL}>`,
      to: [TO_EMAIL],
      replyTo: safeEmail || undefined,
      subject,
      html: `
        <div dir="rtl" style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #eee; border-radius: 8px;">
          <h2 style="color: #0b0d10; border-bottom: 3px solid #f39c12; padding-bottom: 12px;">
            ${isRental ? '🏗️ בקשת השכרת גדרות' : '📋 בקשה להצעת מחיר'} — ${safeName}
          </h2>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr style="background: #f9f9f9;">
              <td style="padding: 10px 14px; font-weight: bold; width: 35%;">שם מלא</td>
              <td style="padding: 10px 14px;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 10px 14px; font-weight: bold;">טלפון</td>
              <td style="padding: 10px 14px;"><a href="tel:${safePhone}" style="color: #1f4e79;">${safePhone}</a></td>
            </tr>
            ${safeEmail ? `
            <tr style="background: #f9f9f9;">
              <td style="padding: 10px 14px; font-weight: bold;">דוא"ל</td>
              <td style="padding: 10px 14px;"><a href="mailto:${safeEmail}" style="color: #1f4e79;">${safeEmail}</a></td>
            </tr>` : ''}
            ${safeProjectType ? `
            <tr>
              <td style="padding: 10px 14px; font-weight: bold;">סוג פרויקט</td>
              <td style="padding: 10px 14px;">${safeProjectType}</td>
            </tr>` : ''}
            ${safeLength ? `
            <tr style="background: #f9f9f9;">
              <td style="padding: 10px 14px; font-weight: bold;">אורך מוערך</td>
              <td style="padding: 10px 14px;">${safeLength} מ׳</td>
            </tr>` : ''}
            ${safeStartDate ? `
            <tr>
              <td style="padding: 10px 14px; font-weight: bold;">תאריך התחלה</td>
              <td style="padding: 10px 14px;">${safeStartDate}</td>
            </tr>` : ''}
            ${safeEndDate ? `
            <tr style="background: #f9f9f9;">
              <td style="padding: 10px 14px; font-weight: bold;">תאריך סיום</td>
              <td style="padding: 10px 14px;">${safeEndDate}</td>
            </tr>` : ''}
            ${safeLocation ? `
            <tr>
              <td style="padding: 10px 14px; font-weight: bold;">מיקום הפרויקט</td>
              <td style="padding: 10px 14px;">${safeLocation}</td>
            </tr>` : ''}
            ${safeNotes ? `
            <tr style="background: #f9f9f9;">
              <td style="padding: 10px 14px; font-weight: bold;">הערות</td>
              <td style="padding: 10px 14px;">${safeNotes}</td>
            </tr>` : ''}
          </table>

          <div style="margin-top: 24px; padding: 14px; background: #fff8e1; border-right: 4px solid #f39c12; border-radius: 4px;">
            <strong>⚡ יעד: מענה תוך שעה בשעות העבודה</strong>
          </div>

          <p style="margin-top: 20px; font-size: 12px; color: #999;">
            הודעה זו נשלחה מאתר <a href="https://hazan-fences.co.il">hazan-fences.co.il</a>
          </p>
        </div>
      `,
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Resend error:', error);
    return res.status(500).json({ error: 'שגיאת שרת, נסה שוב' });
  }
}
