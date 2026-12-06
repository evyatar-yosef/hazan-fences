import { Helmet } from 'react-helmet-async';
import { useOutletContext } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { CONTACT_INFO } from '../data/siteData';

export default function Accessibility() {
  const { settings } = useOutletContext() || {};
  const email = settings?.email || CONTACT_INFO.email;
  const phone = settings?.phone || CONTACT_INFO.phone;

  return (
    <>
      <Helmet>
        <title>הצהרת נגישות — חזן גדרות</title>
        <meta name="description" content="הצהרת הנגישות של אתר חזן גדרות — התאמות נגישות, רמת הנגישות ודרכי התקשרות בנושאי נגישות." />
        <link rel="canonical" href="https://hazan-fences.co.il/accessibility" />
      </Helmet>
      <main id="main-content">
        <PageHero
          eyebrow="ACCESSIBILITY · נגישות"
          title="הצהרת"
          titleAccent="נגישות."
          subtitle="אנו מחויבים להנגשת האתר לכלל האוכלוסייה, כולל אנשים עם מוגבלויות."
          breadcrumbs={["בית", "הצהרת נגישות"]}
        />
        <section style={{ padding: '60px 0', background: 'var(--paper)', color: 'var(--ink)' }}>
          <div className="container" style={{ maxWidth: '800px', lineHeight: '1.8' }}>
            <h2>1. רמת הנגישות באתר</h2>
            <p>
              אתר זה מונגש ברמת AA בהתאם להנחיות הנגישות לתוכן אינטרנט של ה-W3C (WCAG 2.1) ותקן ישראלי ת&quot;י 5568.
            </p>
            <h2>2. התאמות שבוצעו</h2>
            <ul style={{ listStyle: 'disc', paddingRight: '24px' }}>
              <li>ניווט מקלדת מלא בכל רחבי האתר, כולל קישור דילוג לתוכן הראשי וסימון פוקוס ברור.</li>
              <li>ניגודיות צבעים תקינה לקריאה נוחה.</li>
              <li>תמיכה בקוראי מסך באמצעות תגיות סמנטיות ומטא-דאטה תקין.</li>
              <li>עיצוב רספונסיבי מלא לכל סוגי המסכים והמכשירים הניידים.</li>
            </ul>
            <h2>3. דרכי פנייה בנושאי נגישות</h2>
            <p>
              אם נתקלתם בבעיה או בתקלה בנושא הנגישות, נשמח שתעדכנו אותנו כדי שנוכל לתקן ולשפר. פניות ניתן להפנות אל רכז הנגישות במייל:{' '}
              <a href={`mailto:${email}`} style={{ textDecoration: 'underline' }}>{email}</a>{' '}
              או בטלפון:{' '}
              <a href={`tel:${phone}`} dir="ltr" style={{ textDecoration: 'underline' }}>{phone}</a>.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
