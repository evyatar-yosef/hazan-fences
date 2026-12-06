import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

import PhotoCard from '../components/PhotoCard';
import ScrollReveal from '../components/ScrollReveal';
import Icons from '../components/Icons';
import { sanityService } from '../services/sanityService';
import { PHOTOS, CATEGORIES, MOCK_PRODUCTS } from '../data/siteData';
import './Product.css';

const DEFAULT_PRODUCT = MOCK_PRODUCTS[0];

const useCases = [
  { t: "אתרי בנייה היקפיים", d: "גידור מלא של אתר במגדלים ופרויקטים גדולים", photo: PHOTOS.construction1 },
  { t: "תשתיות וכבישים", d: "הפרדה בין שטח עבודה לתנועה פעילה", photo: PHOTOS.road },
  { t: "אתרי הריסה", d: "מניעת גישה לאזור עבודה מסוכן", photo: PHOTOS.crane },
];

export default function Product() {
  const { id } = useParams();
  const initialMock = MOCK_PRODUCTS.find(p => p.id === id) || DEFAULT_PRODUCT;
  const [product, setProduct] = useState(initialMock);
  const [activeImg, setActiveImg] = useState(initialMock.photo || PHOTOS.construction1);

  useEffect(() => {
    let cancelled = false;
    sanityService.getProducts().then(data => {
      if (cancelled) return;
      if (data && data.length > 0) {
        const found = data.find(p => p.id === id) || data[0];
        const nextProduct = {
          id: found.id,
          name: found.name,
          cat: found.category?.name || "מוצרים",
          desc: found.desc,
          photo: found.photo || PHOTOS.construction1,
          specs: found.specs?.length > 0 ? found.specs : DEFAULT_PRODUCT.specs,
          features: found.features?.length > 0 ? found.features : DEFAULT_PRODUCT.features,
        };
        setProduct(nextProduct);
        setActiveImg(nextProduct.photo);
      } else {
        const mockFound = MOCK_PRODUCTS.find(p => p.id === id) || DEFAULT_PRODUCT;
        setProduct(mockFound);
        setActiveImg(mockFound.photo || PHOTOS.construction1);
      }
    });
    return () => { cancelled = true; };
  }, [id]);

  const galleryImages = Array.from(new Set([
    product.photo,
    PHOTOS.construction1,
    PHOTOS.construction2,
    PHOTOS.construction3,
    PHOTOS.crane,
    PHOTOS.site1,
  ].filter(Boolean))).slice(0, 5);

  const structuredData = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.name,
    "image": product.photo,
    "description": product.desc,
    "sku": product.id,
    "brand": {
      "@type": "Brand",
      "name": "חזן גדרות"
    }
  };

  return (
    <>
      <Helmet>
        <title>{`${product.name} — השכרה ומכירה | חזן גדרות`}</title>
        <meta name="description" content={product.desc} />
        <meta property="og:title" content={`${product.name} — חזן גדרות`} />
        <meta property="og:description" content={product.desc} />
        <meta property="og:url" content={`https://hazan-fences.co.il/product/${product.id}`} />
        <meta property="og:image" content={product.photo || "https://hazan-fences.co.il/og-image.png"} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${product.name} — חזן גדרות`} />
        <meta name="twitter:description" content={product.desc} />
        <meta name="twitter:image" content={product.photo || "https://hazan-fences.co.il/og-image.png"} />
        <link rel="canonical" href={`https://hazan-fences.co.il/product/${product.id}`} />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
      <main id="main-content">
        {/* Breadcrumb + Product */}
        <section className="prod-hero">
          <div className="container">
            <nav className="page-hero-breadcrumbs mono" aria-label="פירורי לחם">
              <Link to="/">בית</Link><span className="breadcrumb-sep">/</span>
              <Link to="/category">מוצרים</Link><span className="breadcrumb-sep">/</span>
              <span>{product.cat}</span><span className="breadcrumb-sep">/</span>
              <span className="breadcrumb-active">{product.id}</span>
            </nav>
            <div className="prod-layout">
              <div className="prod-gallery">
                <PhotoCard src={activeImg} alt={product.name} style={{ height: 540 }}>
                  <div className="prod-stock mono">במלאי · 240 יח׳</div>
                </PhotoCard>
                <div className="prod-thumbs">
                  {galleryImages.map((src, i) => (
                    <PhotoCard
                      key={src}
                      src={src}
                      alt={`${product.name} — תמונה ${i + 1}`}
                      style={{ height: 100, cursor: 'pointer' }}
                      className={activeImg === src ? 'prod-thumb-active' : ''}
                      onClick={() => setActiveImg(src)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveImg(src);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`הצג תמונה ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
              <div className="prod-info">
                <div className="eyebrow mono">{(product.cat || 'מוצרים').toUpperCase()} · #{product.id}</div>
                <h1 className="prod-title">{product.name}</h1>
                <p className="prod-desc">{product.desc}</p>
                <div className="prod-buttons">
                  <Link to="/contact" className="btn btn-primary">קבל הצעת מחיר ←</Link>
                  <Link to="/rental" className="btn btn-secondary">להשכרה</Link>
                  <button
                    type="button"
                    className="btn btn-secondary prod-pdf-btn"
                    onClick={() => window.print()}
                  >
                    {Icons.download(14)} הדפס / שמור PDF
                  </button>
                </div>
                <div className="prod-specs">
                  <div className="eyebrow mono">SPECIFICATIONS · מפרט</div>
                  <table className="prod-specs-table">
                    <tbody>
                      {product.specs?.map(([k, v], i) => (
                        <tr key={i}><td className="mono">{k}</td><td>{v}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="prod-features">
          <div className="container">
            <div className="prod-features-layout">
              <ScrollReveal>
                <div className="eyebrow mono">FEATURES</div>
                <h2 className="section-title" style={{ fontSize: 44, lineHeight: 1 }}>למה בוחרים <strong>בה.</strong></h2>
              </ScrollReveal>
              <div className="prod-features-list">
                {product.features?.map((f, i) => (
                  <ScrollReveal key={i} delay={i + 1}>
                    <div className="prod-feature-item">
                      <div className="mono prod-feature-num">0{i + 1}</div>
                      <div>{f}</div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="prod-usecases">
          <div className="container">
            <div className="eyebrow mono">USE CASES · שימושים נפוצים</div>
            <h2 className="section-title" style={{ fontSize: 44, lineHeight: 1, marginBottom: 48 }}>איפה <strong>פוגשים אותה.</strong></h2>
            <div className="prod-usecases-grid">
              {useCases.map((u, i) => (
                <ScrollReveal key={i} delay={i + 1}>
                  <PhotoCard src={u.photo} alt={u.t} style={{ height: 280 }} overlay="linear-gradient(180deg, transparent 50%, rgba(11,13,16,0.85))">
                    <div className="prod-usecase-info">
                      <div className="mono" style={{ fontSize: 10, letterSpacing: '0.2em', color: 'var(--orange)' }}>0{i + 1}</div>
                      <div style={{ fontSize: 22, fontWeight: 700, marginTop: 6 }}>{u.t}</div>
                      <div style={{ fontSize: 13, opacity: 0.85, marginTop: 4 }}>{u.d}</div>
                    </div>
                  </PhotoCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Related */}
        <section className="prod-related">
          <div className="container">
            <div className="eyebrow mono">RELATED · מוצרים קשורים</div>
            <h2 className="section-title" style={{ fontSize: 44, lineHeight: 1, marginBottom: 48 }}>עוד <strong>מהקטלוג.</strong></h2>
            <div className="prod-related-grid">
              {CATEGORIES.slice(0, 4).map((c, i) => (
                <Link to={`/category?category=${c.id}`} key={c.id} className="prod-related-card">
                  <PhotoCard src={c.photo} alt={c.name} style={{ height: 220 }} />
                  <div style={{ paddingTop: 14 }}>
                    <div className="mono" style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.15em' }}>0{i + 1} · {c.code}</div>
                    <div style={{ fontSize: 17, fontWeight: 700, marginTop: 6, color: 'var(--text)' }}>{c.name}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
