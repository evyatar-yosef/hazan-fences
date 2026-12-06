import { applyCors, escapeHtml, validateEmail, validatePhone, sendLeadEmail } from './_lib/mailer.js';

export default async function handler(req, res) {
  applyCors(req, res);

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const {
    name, phone, email,
    project_type, length, start_date, end_date, location,
    services, total_price, notes, form_source, fax
  } = body;

  // Honeypot spam check
  if (fax) {
    return res.status(200).json({ success: true });
  }

  if (!name || !String(name).trim() || !phone || !String(phone).trim()) {
    return res.status(400).json({ error: 'שם וטלפון הם שדות חובה' });
  }

  if (!validatePhone(phone)) {
    return res.status(400).json({ error: 'מספר טלפון לא תקין' });
  }

  const emailCheck = validateEmail(email);
  if (!emailCheck.valid) {
    return res.status(400).json({ error: 'כתובת דוא״ל לא תקינה' });
  }

  const safeName = escapeHtml(name, 120);
  const safePhone = escapeHtml(phone, 30);
  const safeEmail = escapeHtml(emailCheck.value || '', 254);
  const safeProjectType = escapeHtml(project_type, 200);
  const rawLength = escapeHtml(length, 50);
  const formattedLength = rawLength
    ? (rawLength.includes('מ') ? rawLength : `${rawLength} מ׳`)
    : '';
  const safeStartDate = escapeHtml(start_date, 30);
  const safeEndDate = escapeHtml(end_date, 30);
  const safeLocation = escapeHtml(location, 250);
  const safeServices = escapeHtml(services, 500);
  const safeTotalPrice = escapeHtml(total_price, 60);
  const safeNotes = escapeHtml(notes, 2000).replace(/\n/g, '<br />');

  const isRental = form_source === 'rental';
  const subject = isRental
    ? `🏗️ בקשת השכרה — ${safeName}${formattedLength ? ` | ${formattedLength}` : ''}`
    : `📋 בקשה להצעת מחיר — ${safeName}`;

  try {
    const result = await sendLeadEmail({
      replyTo: emailCheck.value,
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
              <td style="padding: 10px 14px; font-weight: bold;">סוג פרויקט / גדר</td>
              <td style="padding: 10px 14px;">${safeProjectType}</td>
            </tr>` : ''}
            ${formattedLength ? `
            <tr style="background: #f9f9f9;">
              <td style="padding: 10px 14px; font-weight: bold;">אורך מוערך</td>
              <td style="padding: 10px 14px;">${formattedLength}</td>
            </tr>` : ''}
            ${safeServices ? `
            <tr>
              <td style="padding: 10px 14px; font-weight: bold;">שירותים נוספים</td>
              <td style="padding: 10px 14px;">${safeServices}</td>
            </tr>` : ''}
            ${safeTotalPrice ? `
            <tr style="background: #f9f9f9;">
              <td style="padding: 10px 14px; font-weight: bold;">הערכת מחיר במחשבון</td>
              <td style="padding: 10px 14px;"><strong>${safeTotalPrice}</strong></td>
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

    if (!result.ok) {
      return res.status(result.status).json({ error: result.error });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Quote handler error:', error);
    return res.status(500).json({ error: 'שגיאת שרת, נסו שוב מאוחר יותר' });
  }
}
