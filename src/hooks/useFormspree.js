import { useState } from 'react';

/**
 * useFormSubmit — hook לשליחת טפסים.
 * השליחה מתבצעת ברקע לשרת (Vercel Serverless Function) אשר שולח מייל למנהל האתר.
 * הלקוח מקבל חיווי הצלחה נקי על המסך ללא פתיחת חלונות חיצוניים.
 *
 * @param {string} endpoint — נתיב ה-API, לדוגמה: '/api/contact' או '/api/quote'
 */
export function useFormSubmit(endpoint) {
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  async function submit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const body = Object.fromEntries(formData.entries());

    // Honeypot — אם שדה ה-fax מולא, מדובר בספאם
    if (body.fax) return;

    setStatus('submitting');

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (res.ok) {
        setStatus('success');
        e.target.reset();
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error('Form submission error:', err);
      setStatus('error');
    }
  }

  return { status, submit };
}

// Backward compat alias
export const useFormspree = useFormSubmit;
