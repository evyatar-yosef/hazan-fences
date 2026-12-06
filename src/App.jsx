import { Outlet, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { sanityService } from './services/sanityService';
import { CONTACT_INFO } from './data/siteData';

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

  const phone = settings?.phone || CONTACT_INFO.phone;
  const email = settings?.email || CONTACT_INFO.email;
  const address = settings?.address || CONTACT_INFO.address;

  // JSON-LD structured data for Local Business
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "חזן פתרונות בתנועה",
    "image": "https://hazan-fences.co.il/og-image.png",
    "url": "https://hazan-fences.co.il/",
    "telephone": phone,
    "email": email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": address,
      "addressLocality": "מודיעין",
      "addressCountry": "IL"
    },
    "openingHours": "Su,Mo,Tu,We,Th 07:00-19:00",
    "priceRange": "$$"
  };

  return (
    <div className="site-wrapper" dir="rtl">
      <a href="#main-content" className="skip-link">דלג לתוכן הראשי</a>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
      <Header settings={settings} />
      <Outlet context={{ settings }} />
      <Footer settings={settings} />
      <WhatsAppButton settings={settings} />
    </div>
  );
}
