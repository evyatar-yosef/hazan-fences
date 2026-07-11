import { useState } from 'react';
import { CONTACT_INFO } from '../data/siteData';

// מילון שמות השדות בעברית עבור הודעת הוואטסאפ
const FIELD_LABELS = {
  name: 'שם מלא',
  phone: 'טלפון',
  email: 'דוא"ל',
  interest: 'תחום עניין',
  urgency: 'דחיפות',
  project_type: 'סוג פרויקט/גדר',
  length: 'אורך',
  start_date: 'תאריך התחלה',
  end_date: 'תאריך סיום',
  location: 'מיקום הפרויקט',
  notes: 'הערות',
  services: 'שירותים נוספים',
  total_price: 'סכום מוערך'
};

const SOURCE_NAMES = {
  rental: 'מחשבון השכרת גדרות',
  contact: 'טופס צור קשר',
  quote: 'בקשת הצעת מחיר'
};

/**
 * useFormSubmit — hook כללי לשליחת טפסים ל-API הפנימי (Vercel Serverless + Resend)
 * @param {string} endpoint — נתיב ה-API, לדוגמה: '/api/contact' או '/api/quote'
 */
export function useFormSubmit(endpoint) {
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  async function submit(e) {
    e.preventDefault();
    setStatus('submitting');

    const formData = new FormData(e.target);
    const body = Object.fromEntries(formData.entries());

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        setStatus('success');
        e.target.reset();

        // עיבוד מספר הטלפון של העסק לקבלת מספר נקי ותקני לוואטסאפ
        const rawPhone = CONTACT_INFO.whatsapp || '052-426-9678';
        const cleanPhone = rawPhone.replace(/\D/g, '');
        const formattedPhone = cleanPhone.startsWith('0') ? '972' + cleanPhone.slice(1) : cleanPhone;

        // בניית הודעת הוואטסאפ בעברית
        let message = `*שלום חזן גדרות, נשלחה פנייה חדשה מהאתר!*\n\n`;

        if (body.form_source) {
          const sourceName = SOURCE_NAMES[body.form_source] || body.form_source;
          message += `*סוג פנייה:* ${sourceName}\n`;
        } else if (endpoint.includes('contact')) {
          message += `*סוג פנייה:* טופס צור קשר\n`;
        } else if (endpoint.includes('quote')) {
          message += `*סוג פנייה:* בקשת הצעת מחיר\n`;
        }

        message += `-------------------------\n`;

        for (const [key, value] of Object.entries(body)) {
          // נתעלם משדות ריקים, שדה ה-honeypot של ספאם ומקור הטופס שכבר הצגנו
          if (value && key !== 'fax' && key !== 'form_source') {
            const label = FIELD_LABELS[key] || key;
            message += `*${label}:* ${value}\n`;
          }
        }

        // יצירת קישור וואטסאפ ופתיחה בלשונית חדשה
        const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return { status, submit };
}

// Backward compat alias (במקרה שנשתמש בשם הישן)
export const useFormspree = useFormSubmit;
