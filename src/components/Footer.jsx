import { Link } from 'react-router-dom';
import Logo from './Logo';
import { CATEGORIES, FOOTER_LINKS, CONTACT_INFO } from '../data/siteData';
import './Footer.css';

export default function Footer({ settings }) {
  const phone = settings?.phone || CONTACT_INFO.phone;
  const email = settings?.email || CONTACT_INFO.email;
  const address = settings?.address || CONTACT_INFO.address;
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" id="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <Logo tone="dark" />
            <p className="footer-desc">
              חזן פתרונות בתנועה — גידור מקצה לקצה. השכרה, מכירה, התקנה ופירוק לאתרי בנייה, אירועים ותשתיות מאז 2002.
            </p>
            <div className="footer-contact-info mono">
              <a href={`tel:${phone}`} className="footer-phone" dir="ltr">{phone.replace(/-/g, '·')}</a>
              <a href={`mailto:${email}`} className="footer-email">{email.toUpperCase()}</a>
            </div>
          </div>

          {/* Products Column */}
          <div className="footer-col">
            <div className="footer-col-title mono">מוצרים</div>
            {CATEGORIES.slice(0, 6).map(c => (
              <Link key={c.id} to={`/category?category=${c.id}`} className="footer-link">{c.name}</Link>
            ))}
          </div>

          {/* Popular Solutions Column */}
          <div className="footer-col">
            <div className="footer-col-title mono">פתרונות גידור</div>
            {FOOTER_LINKS.slice(0, 6).map(l => (
              <Link key={l} to={`/category?search=${encodeURIComponent(l)}`} className="footer-link">{l}</Link>
            ))}
          </div>

          {/* Contact Column */}
          <div className="footer-col">
            <div className="footer-col-title mono">יצירת קשר</div>
            <div className="footer-address">
              <div>{address}</div>
              <div dir="ltr" style={{ textAlign: "right" }}>
                <a href={`tel:${phone}`}>{phone.replace(/-/g, '·')}</a>
              </div>
              <div>
                <a href={`mailto:${email}`}>{email}</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom mono">
          <span>© {year} חזן פתרונות בתנועה</span>
          <span className="footer-bottom-links">
            <Link to="/privacy">תקנון ומדיניות</Link>
            <span className="footer-dot"> · </span>
            <Link to="/accessibility">הצהרת נגישות</Link>
            <span className="footer-dot"> · </span>
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer">מפת אתר</a>
          </span>
        </div>
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', background: '#050505', position: 'relative', zIndex: 1, width: '100%' }}>
        <div style={{ padding: '12px 6px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <span style={{ fontSize: 11, color: '#9ca3af' }}>כל הזכויות שמורות © {year} | עוצב ונבנה ע&quot;י</span>
          <a href="https://siteko.tech" target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#fff', fontSize: 10, textDecoration: 'none', opacity: 0.9 }}>
            סייטקו מערכות
            <img src="https://siteko.tech/assets/images/logo-1.webp" alt="Siteko" style={{ height: 36, width: 'auto' }} loading="lazy" />
          </a>
        </div>
      </div>
    </footer>
  );
}
