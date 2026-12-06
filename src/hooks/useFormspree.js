import { useState } from 'react';

/**
 * useFormSubmit — hook לשליחת טפסים.
 * השליחה מתבצעת ברקע לשרת (Vercel Serverless Function) אשר שולח מייל למנהל האתר.
 *
 * @param {string} endpoint — נתיב ה-API, לדוגמה: '/api/contact' או '/api/quote'
 */
export function useFormSubmit(endpoint) {
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');

  async function submit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const body = Object.fromEntries(formData.entries());

    // Honeypot — אם שדה ה-fax מולא, מדובר בספאם
    if (body.fax) {
      setStatus('success');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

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
        let msg = '';
        try {
          const data = await res.json();
          msg = data?.error || '';
        } catch {
          // ignore JSON parse error
        }
        setErrorMessage(msg);
        setStatus('error');
      }
    } catch (err) {
      console.error('Form submission error:', err);
      setErrorMessage('');
      setStatus('error');
    }
  }

  return { status, errorMessage, submit };
}

// Backward compat alias
export const useFormspree = useFormSubmit;
