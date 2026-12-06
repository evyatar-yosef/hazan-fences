import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PageHero from '../components/PageHero';
import PhotoCard from '../components/PhotoCard';
import ScrollReveal from '../components/ScrollReveal';
import { sanityService } from '../services/sanityService';
import { CATEGORIES, MOCK_PRODUCTS } from '../data/siteData';
import './Category.css';

const FILTERS = [
  { t: "גובה", opts: ["1.8 מ׳", "2.0 מ׳", "2.4 מ׳", "3.0 מ׳"], key: "height" },
  { t: "חומר", opts: ["פלדה מגולוונת", "פלדה צבועה", "פלדה כבדה"], key: "material" },
  { t: "סוג שימוש", opts: ["השכרה", "רכישה", "ארוך טווח"], key: "usage" },
];

const FAQS = [
  { q: "כמה זמן לוקח לקבל אספקה?", a: "ברוב המקרים 24 שעות מאישור הזמנה. במצבי חירום — תוך 4 שעות מאזור המרכז." },
  { q: "האם הגדרות עומדות בתקן ישראלי?", a: "כן. כל הגדרות שלנו עומדות בת״י 4273 ומיוצרות תחת ISO 9001:2015." },
  { q: "מה מינימום הכמות להזמנה?", a: "אין מינימום למוצר אך יש מינימום חיוב חודשי של 1,800 ₪. מתחת לזה נמליץ על פתרון פרטי." },
  { q: "האם מחיר ההשכרה כולל התקנה?", a: "התקנה ופירוק הם תוספת אופציונלית של 8% ו-4% בהתאמה. ללקוחות חוזרים — כלול." },
  { q: "מה קורה אם הגדר ניזוקה באתר?", a: "בלאי סביר כלול. נזק חריג מחויב לפי טבלת מחיר. ביטוח מורחב — תוספת של 3%." },
];

export default function Category() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || '';
  const searchParam = searchParams.get('search') || '';

  const cat = CATEGORIES.find(c => c.id === categoryParam) || CATEGORIES[0];
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilters, setActiveFilters] = useState({
    height: [],
    material: [],
    usage: []
  });
  const [sortBy, setSortBy] = useState('relevance');

  useEffect(() => {
    sanityService.getProducts().then(data => {
      if (data && data.length > 0) {
        setProducts(data);
      } else {
        setProducts(MOCK_PRODUCTS);
      }
      setLoading(false);
    });
  }, []);

  const toggleFilter = (key, value) => {
    setActiveFilters(prev => {
      const current = prev[key];
      const next = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value];
      return { ...prev, [key]: next };
    });
  };

  const clearAllFilters = () => {
    setActiveFilters({ height: [], material: [], usage: [] });
    if (categoryParam || searchParam) {
      setSearchParams({});
    }
  };

  const cycleSort = () => {
    const options = ['relevance', 'name', 'id'];
    const nextIdx = (options.indexOf(sortBy) + 1) % options.length;
    setSortBy(options[nextIdx]);
  };

  const filteredProducts = products.filter(prod => {
    if (categoryParam) {
      const matchesCatId = prod.categoryId === categoryParam || prod.category?.code === categoryParam;
      const matchesCatName = prod.cat === cat.name || prod.category?.name === cat.name;
      // Only enforce category filter if at least one product has category info matching it
      const anyMatch = products.some(p => p.categoryId === categoryParam || p.category?.code === categoryParam || p.cat === cat.name);
      if (anyMatch && !matchesCatId && !matchesCatName) {
        return false;
      }
    }
    if (searchParam.trim()) {
      const q = searchParam.trim().toLowerCase();
      const hay = `${prod.name || ''} ${prod.desc || ''} ${prod.cat || ''} ${prod.material || ''}`.toLowerCase();
      const words = q.split(/\s+/).filter(w => w.length > 2);
      const matchesSearch = hay.includes(q) || (words.length > 0 && words.some(w => hay.includes(w)));
      if (!matchesSearch) return false;
    }
    if (activeFilters.height.length > 0 && !activeFilters.height.includes(prod.height)) {
      return false;
    }
    if (activeFilters.material.length > 0 && !activeFilters.material.includes(prod.material)) {
      return false;
    }
    if (activeFilters.usage.length > 0) {
      const prodUsage = prod.usage || prod.uses || [];
      if (prodUsage.length > 0 && !activeFilters.usage.some(u => prodUsage.includes(u))) {
        return false;
      }
    }
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'name') {
      return (a.name || '').localeCompare(b.name || '', 'he');
    }
    if (sortBy === 'id') {
      return String(a.id || '').localeCompare(String(b.id || ''));
    }
    return 0;
  });

  const sortLabel = sortBy === 'relevance' ? 'רלוונטיות' : sortBy === 'name' ? 'שם' : 'מק״ט';
  const hasActiveFilters = activeFilters.height.length > 0 || activeFilters.material.length > 0 || activeFilters.usage.length > 0 || Boolean(categoryParam || searchParam);

  return (
    <>
      <Helmet>
        <title>קטלוג גדרות לאתרי בנייה — כל הסוגים והמחירים | חזן גדרות</title>
        <meta name="description" content="קטלוג גדרות זמניות לאתרי בנייה, אירועים ותשתיות. מעל מ-60 מוצרים, תקן ישראלי 4273, אספקה תוך 24 שעות. גדרות בנייה, איסכורית, רשת, אירועים ועוד." />
        <meta property="og:title" content="קטלוג גדרות — חזן גדרות" />
        <meta property="og:description" content="קטלוג גדרות זמניות לאתרי בנייה, אירועים ותשתיות. מגוון רחב של פתרונות גידור." />
        <meta property="og:url" content="https://hazan-fences.co.il/category" />
        <meta property="og:image" content="https://hazan-fences.co.il/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="קטלוג גדרות — חזן גדרות" />
        <meta name="twitter:description" content="קטלוג גדרות זמניות לאתרי בנייה, אירועים ותשתיות." />
        <meta name="twitter:image" content="https://hazan-fences.co.il/og-image.png" />
        <link rel="canonical" href="https://hazan-fences.co.il/category" />
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "כמה זמן לוקח לקבל אספקה?",
                "acceptedAnswer": { "@type": "Answer", "text": "ברוב המקרים 24 שעות מאישור הזמנה. במצבי חירום — תוך 4 שעות מאזור המרכז." }
              },
              {
                "@type": "Question",
                "name": "האם הגדרות עומדות בתקן ישראלי?",
                "acceptedAnswer": { "@type": "Answer", "text": "כן. כל הגדרות שלנו עומדות בת״י 4273 ומיוצרות תחת ISO 9001:2015." }
              },
              {
                "@type": "Question",
                "name": "מה מינימום הכמות להזמנה?",
                "acceptedAnswer": { "@type": "Answer", "text": "אין מינימום למוצר אך יש מינימום חיוב חודשי של 1,800 ₪." }
              },
              {
                "@type": "Question",
                "name": "האם מחיר ההשכרה כולל התקנה?",
                "acceptedAnswer": { "@type": "Answer", "text": "התקנה ופירוק הם תוספת אופציונלית של 8% ו-4% בהתאמה. ללקוחות חוזרים — כלול." }
              },
              {
                "@type": "Question",
                "name": "מה קורה אם הגדר ניזוקת באתר?",
                "acceptedAnswer": { "@type": "Answer", "text": "בלאי סביר כלול. נזק חריג מחויב לפי טבלת מחיר. ביטוח מורחב — תוספת של 3%." }
              }
            ]
          }
        `}</script>
      </Helmet>
      <main id="main-content">
        <PageHero
          eyebrow={`CATEGORY · ${cat.code}`}
          title={categoryParam ? cat.name : "גדרות"}
          titleAccent={categoryParam ? "" : "לאתרי בנייה."}
          subtitle={categoryParam ? `${cat.desc}. עומדות בתקן ישראלי 4273, אספקה תוך 24 שעות מהזמנה.` : "גדרות כבדות לאתרי בנייה פעילים. עומדות בתקן ישראלי 4273, מיוצרות מפלדה מגולוונת, מתקבלות לאספקה תוך 24 שעות מהזמנה."}
          breadcrumbs={[
            { label: "בית", to: "/" },
            { label: "מוצרים", to: "/category" },
            { label: cat.name }
          ]}
        />

        {/* Overview */}
        <section className="cat-overview">
          <div className="container" style={{ maxWidth: 920 }}>
            <div className="eyebrow mono">OVERVIEW</div>
            <p className="cat-overview-text">
              גדרות לאתרי בנייה הן הקו הראשון בבטיחות — מפרידות בין שטח עבודה פעיל לקהל, מגנות על ציוד ועובדים, ועומדות בדרישות מכון התקנים. אנחנו מחזיקים מלאי קבוע של למעלה מ-12,000 מטר רץ במגוון גבהים, מתאימים לכל סוג של אתר.
            </p>
          </div>
        </section>

        {/* Filters + Products Grid */}
        <section className="cat-products">
          <div className="container">
            <div className="cat-layout">
              {/* Sidebar */}
              <aside className="cat-sidebar">
                <div className="eyebrow mono">FILTERS · סינון</div>
                {FILTERS.map(f => (
                  <div key={f.t} className="cat-filter-group">
                    <div className="cat-filter-title">{f.t}</div>
                    {f.opts.map((o) => {
                      const isChecked = activeFilters[f.key].includes(o);
                      return (
                        <div
                          key={o}
                          className="cat-filter-option"
                          onClick={() => toggleFilter(f.key, o)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              toggleFilter(f.key, o);
                            }
                          }}
                          style={{ cursor: 'pointer' }}
                          role="checkbox"
                          aria-checked={isChecked}
                          tabIndex={0}
                        >
                          <div className={`cat-checkbox ${isChecked ? 'checked' : ''}`}>
                            {isChecked && <span>✓</span>}
                          </div>
                          <span>{o}</span>
                        </div>
                      );
                    })}
                  </div>
                ))}
                {hasActiveFilters && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ width: '100%', marginTop: 8, marginBottom: 16, padding: '10px 14px', fontSize: 12 }}
                    onClick={clearAllFilters}
                  >
                    נקה סינון ✕
                  </button>
                )}
                <div className="cat-sidebar-cta">
                  <div className="eyebrow mono">QUOTE</div>
                  <div className="cat-sidebar-cta-title">צריך כמות גדולה?</div>
                  <div className="cat-sidebar-cta-desc">הצעת מחיר מותאמת תוך שעה.</div>
                  <Link to="/contact" className="btn btn-orange" style={{ width: '100%', marginTop: 16 }}>
                    לקבלת הצעה ←
                  </Link>
                </div>
              </aside>

              {/* Product Grid */}
              <div className="cat-main">
                <div className="cat-toolbar">
                  <div className="cat-count mono">
                    {sortedProducts.length} מוצרים בקטגוריה
                    {searchParam && ` · חיפוש: "${searchParam}"`}
                  </div>
                  <button
                    type="button"
                    className="cat-sort mono"
                    onClick={cycleSort}
                    title="לחצו לשינוי סדר המיון"
                  >
                    SORT · {sortLabel} ↓
                  </button>
                </div>
                <div className="cat-product-grid">
                  {loading ? (
                    Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className="cat-product-card" style={{ opacity: 0.5, pointerEvents: 'none' }}>
                        <div style={{ height: 240, backgroundColor: 'rgba(11,13,16,0.08)', borderRadius: 4 }} />
                        <div className="cat-product-info">
                          <div style={{ height: 20, width: '70%', backgroundColor: 'rgba(11,13,16,0.12)', marginBottom: 12, borderRadius: 2 }} />
                          <div style={{ height: 16, width: '40%', backgroundColor: 'rgba(11,13,16,0.08)', borderRadius: 2 }} />
                        </div>
                      </div>
                    ))
                  ) : sortedProducts.length > 0 ? (
                    sortedProducts.map((prod) => (
                      <ScrollReveal key={prod.id}>
                        <Link to={`/product/${prod.id}`} className="cat-product-card">
                          <PhotoCard src={prod.photo} style={{ height: 240 }} alt={prod.name}>
                            <div className="cat-product-id mono">{prod.id}</div>
                          </PhotoCard>
                          <div className="cat-product-info">
                            <div className="cat-product-name">{prod.name}</div>
                            <div className="cat-product-specs mono">
                              <span>{prod.height}</span>
                              <span className="cat-spec-sep">│</span>
                              <span>{prod.material}</span>
                            </div>
                            <div className="cat-product-link">
                              <span>פרטים נוספים</span>
                            </div>
                          </div>
                        </Link>
                      </ScrollReveal>
                    ))
                  ) : (
                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px 0', opacity: 0.7 }}>
                      <p>לא נמצאו מוצרים המתאימים לסינון שבחרתם.</p>
                      <button type="button" className="btn btn-secondary" style={{ marginTop: 16 }} onClick={clearAllFilters}>
                        הצג את כל המוצרים
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="cat-faq">
          <div className="container" style={{ maxWidth: 920 }}>
            <div className="eyebrow mono">FAQ — שאלות נפוצות</div>
            <h2 className="section-title">מה כדאי <strong>לדעת.</strong></h2>
            <div className="cat-faq-list">
              {FAQS.map((faq, i) => (
                <details key={i} className="cat-faq-item">
                  <summary>
                    <span>{faq.q}</span>
                    <span className="cat-faq-icon">+</span>
                  </summary>
                  <div className="cat-faq-answer">{faq.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
