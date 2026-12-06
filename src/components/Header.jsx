import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';
import Icons from './Icons';
import { NAV_ITEMS, CONTACT_INFO } from '../data/siteData';
import './Header.css';

export default function Header({ settings }) {
  const location = useLocation();
  const [openAtPath, setOpenAtPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const mobileOpen = openAtPath === location.pathname;
  const toggleMobile = () => {
    setOpenAtPath(prev => (prev === location.pathname ? null : location.pathname));
  };
  const closeMobile = () => setOpenAtPath(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const phone = settings?.phone || CONTACT_INFO.phone;

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`} id="site-header">
      {/* Top Info Bar */}
      <div className="header-topbar">
        <div className="container header-topbar-inner">
          <div className="mono header-locations">מודיעין · תל אביב · חיפה · באר שבע</div>
          <div className="header-topbar-right mono">
            <span>{settings?.addressDetail || 'א-ה 07:00–19:00'}</span>
            <span className="divider">│</span>
            <span className="header-status">● זמין עכשיו</span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="header-main">
        <div className="container header-main-inner">
          <Link to="/" className="header-logo" aria-label="חזן גדרות — דף הבית">
            <Logo tone="light" />
          </Link>

          {/* Desktop Nav */}
          <nav className="header-nav desktop-only" aria-label="ניווט ראשי">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`header-nav-link ${location.pathname === item.path ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <a href={`tel:${phone}`} className="header-phone mono desktop-only" dir="ltr">
              {phone.replace(/-/g, '·')}
            </a>
            <Link to="/contact" className="btn btn-blue header-cta desktop-only">
              הצעת מחיר
            </Link>
            <button
              type="button"
              className="mobile-menu-btn mobile-only"
              onClick={toggleMobile}
              aria-label={mobileOpen ? "סגור תפריט" : "פתח תפריט"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              id="mobile-menu-toggle"
            >
              {mobileOpen ? Icons.x(24) : Icons.menu(24)}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`mobile-menu ${mobileOpen ? 'open' : ''}`}
        id="mobile-menu"
        aria-hidden={!mobileOpen}
      >
        <nav className="mobile-nav" aria-label="ניווט נייד">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={closeMobile}
              tabIndex={mobileOpen ? 0 : -1}
              className={`mobile-nav-link ${location.pathname === item.path ? 'active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu-footer">
          <a
            href={`tel:${phone}`}
            className="mobile-phone mono"
            dir="ltr"
            tabIndex={mobileOpen ? 0 : -1}
          >
            {phone}
          </a>
          <Link
            to="/contact"
            onClick={closeMobile}
            tabIndex={mobileOpen ? 0 : -1}
            className="btn btn-primary"
            style={{ width: '100%' }}
          >
            הצעת מחיר ←
          </Link>
        </div>
      </div>
    </header>
  );
}
