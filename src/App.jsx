import { Outlet, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { sanityService } from './services/sanityService';

export default function App() {
  const { pathname } = useLocation();
  const [settings, setSettings] = useState(null);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    sanityService.getSiteSettings().then(data => {
      if (data) setSettings(data);
    });
  }, []);

  return (
    <div className="site-wrapper" dir="rtl">
      <Header settings={settings} />
      <Outlet context={{ settings }} />
      <Footer settings={settings} />
      <WhatsAppButton settings={settings} />
    </div>
  );
}
