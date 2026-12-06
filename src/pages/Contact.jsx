import { Helmet } from 'react-helmet-async';
import { useOutletContext } from 'react-router-dom';
import PageHero from '../components/PageHero';
import ScrollReveal from '../components/ScrollReveal';
import FormField from '../components/FormField';
import Icons from '../components/Icons';
import { useFormSubmit } from '../hooks/useFormspree';
import { CONTACT_INFO } from '../data/siteData';
import './Contact.css';

export default function Contact() {
  const { settings } = useOutletContext() || {};
  const { status, errorMessage, submit } = useFormSubmit('/api/contact');

  const rawWhatsapp = settings?.whatsapp || CONTACT_INFO.whatsapp;
  const cleanWa = rawWhatsapp.replace(/\D/g, '');
  const waHref = `https://wa.me/${cleanWa.startsWith('0') ? '972' + cleanWa.slice(1) : cleanWa}`;

  const channels = [
    { icon: Icons.phone, label: "קווי", v: settings?.phone || CONTACT_INFO.phone, href: `tel:${settings?.phone || CONTACT_INFO.phone}`, sub: "מענה אנושי 07:00–19:00" },
    { icon: Icons.whatsapp, label: "וואטסאפ", v: rawWhatsapp, href: waHref, external: true, sub: "הודעות 24/7" },
    { icon: Icons.clock, label: "חירום", v: settings?.whatsapp || CONTACT_INFO.emergency, href: `tel:${settings?.whatsapp || CONTACT_INFO.emergency}`, sub: "סופ״ש וחגים בלבד" },
  ];

  return (
    <>
      <Helmet>
        <title>צור קשר — חזן גדרות, מענה תוך 60 דקות</title>
        <meta name="description" content="יצירת קשר עם חזן גדרות — טלפון, וואטסאפ וטופס מקוון. מענה אנושי תוך 60 דקות בשעות העבודה. הצעת מחיר לאספקת גדרות לאתר בנייה, אירוע או תשתית." />
        <meta property="og:title" content="צור קשר | חזן גדרות" />
        <meta property="og:description" content="מענה אנושי תוך 60 דקות בשעות העבודה. טלפון, וואטסאפ או טופס מקוון להצעת מחיר." />
        <meta property="og:url" content="https://hazan-fences.co.il/contact" />
        <meta property="og:image" content="https://hazan-fences.co.il/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="צור קשר | חזן גדרות" />
        <meta name="twitter:description" content="מענה אנושי תוך 60 דקות בשעות העבודה." />
        <meta name="twitter:image" content="https://hazan-fences.co.il/og-image.png" />
        <link rel="canonical" href="https://hazan-fences.co.il/contact" />
      </Helmet>
      <main id="main-content">
      <PageHero
        eyebrow="CONTACT · צור קשר"
        title="מענה תוך"
        titleAccent="60 דקות."
        subtitle="בשעות העבודה, או בבוקר למחרת. ללא יוצא מן הכלל."
        breadcrumbs={["בית", "צור קשר"]}
      />

      <section className="contact-main">
        <div className="container">
          <div className="contact-layout">
            {/* Channels */}
            <div className="contact-channels">
              <ScrollReveal>
                <div className="eyebrow mono">01 — CHANNELS</div>
                <h2 className="section-title" style={{ fontSize: 44 }}>דרכי <strong>יצירת קשר.</strong></h2>
              </ScrollReveal>
              <div className="contact-channel-list">
                {channels.map((c, i) => (
                  <div key={i} className="contact-channel">
                    <div className="contact-channel-icon">{c.icon(24)}</div>
                    <div className="contact-channel-info">
                      <div className="mono contact-channel-label">{c.label.toUpperCase()}</div>
                      <a
                        href={c.href}
                        className="contact-channel-value"
                        dir="ltr"
                        {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        {c.v}
                      </a>
                      <div className="contact-channel-sub">{c.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="contact-hq">
                <div className="eyebrow mono">HQ · מודיעין</div>
                <div className="contact-hq-address">{settings?.address || CONTACT_INFO.address}</div>
                <div className="contact-hq-detail">{settings?.addressDetail || CONTACT_INFO.addressDetail}</div>
                 <div className="contact-hq-buttons">
                  <a
                    href="https://waze.com/ul?ll=31.8969,35.0126&navigate=yes"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    style={{ padding: '8px 14px', fontSize: 12, textDecoration: 'none', display: 'inline-block' }}
                  >
                    Waze
                  </a>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=31.8969,35.0126"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                    style={{ padding: '8px 14px', fontSize: 12, textDecoration: 'none', display: 'inline-block' }}
                  >
                    Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="contact-form-section">
              <ScrollReveal>
                <div className="eyebrow mono">02 — FORM</div>
                <h2 className="section-title" style={{ fontSize: 44 }}>או <strong>השאירו פרטים.</strong></h2>
              </ScrollReveal>
              <form className="contact-form" onSubmit={submit}>
                <input type="text" name="fax" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
                <div className="contact-form-grid">
                  <FormField label="שם מלא" placeholder="ישראל ישראלי" name="name" required />
                  <FormField label="טלפון" placeholder="050-0000000" name="phone" type="tel" required />
                  <FormField label="דוא״ל" placeholder="you@example.com" full name="email" type="email" required />
                  <FormField label="תחום עניין" placeholder="השכרה / רכישה / ייעוץ" name="interest" />
                  <FormField label="דחיפות" placeholder="מיידי / שבוע / חודש" name="urgency" />
                </div>
                <div className="form-field" style={{ gridColumn: '1 / -1', marginTop: 8 }}>
                  <label>
                    הערות
                    <textarea rows={4} placeholder="ספרו לנו על הפרויקט..." name="notes" />
                  </label>
                </div>

                {status === 'success' && (
                  <div className="form-success-msg" role="status">
                    ✅ הפנייה נשלחה בהצלחה! נחזור אליך תוך 60 דקות.
                  </div>
                )}
                {status === 'error' && (
                  <div className="form-error-msg" role="alert">
                    ⚠️ {errorMessage || 'אירעה שגיאה. נסה שנית או התקשר בטלפון.'}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn-primary contact-submit"
                  id="contact-submit-btn"
                  disabled={status === 'submitting' || status === 'success'}
                >
                  {status === 'submitting' ? 'שולח...' : 'שליחה ←'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="contact-map">
        <div className="contact-map-inner">
          <div className="contact-map-grid" />
          <div className="contact-map-pin">
            <div className="contact-map-dot" />
            <div className="mono contact-map-coords">HAZAN HQ · 31.8969°N 35.0126°E</div>
          </div>
        </div>
      </section>
    </main>
    </>
  );
}
