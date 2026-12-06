import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PageHero from '../components/PageHero';
import PhotoCard from '../components/PhotoCard';
import ScrollReveal from '../components/ScrollReveal';
import Icons from '../components/Icons';
import { sanityService } from '../services/sanityService';
import { PHOTOS } from '../data/siteData';
import './Articles.css';

const MOCK_POSTS = [
  { id: "how-to-choose-fence-2026", t: "איך בוחרים גדר לאתר בנייה? מדריך 2026", c: "מדריכים", d: "12 באפריל 2026", r: "8 דק׳", photo: PHOTOS.construction1, featured: true },
  { id: "israeli-standard-4273", t: "תקן ישראלי 4273 — מה באמת חייבים לדעת", c: "רגולציה", d: "3 באפריל 2026", r: "5 דק׳", photo: PHOTOS.blueprint },
  { id: "festival-fencing-lessons", t: "גידור פסטיבל: לקחים מפסטיבל האביב", c: "מקרי בוחן", d: "28 במרץ 2026", r: "6 דק׳", photo: PHOTOS.event },
  { id: "how-many-meters-calculator", t: "כמה מטרים באמת צריך? מחשבון שימושי", c: "טיפים", d: "20 במרץ 2026", r: "4 דק׳", photo: PHOTOS.construction3 },
  { id: "iskurit-vs-mesh", t: "איסכורית מול רשת — מה מתאים לאיזה פרויקט", c: "השוואות", d: "14 במרץ 2026", r: "7 דק׳", photo: PHOTOS.fenceMesh },
  { id: "10-common-fencing-mistakes", t: "10 טעויות נפוצות בהזמנת גדר זמנית", c: "טיפים", d: "6 במרץ 2026", r: "5 דק׳", photo: PHOTOS.site1 },
];

export default function Articles() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('הכל');

  useEffect(() => {
    sanityService.getArticles().then(data => {
      if (data && data.length > 0) {
        setPosts(data);
      } else {
        setPosts(MOCK_POSTS);
      }
      setLoading(false);
    });
  }, []);

  // Build tabs dynamically from loaded posts so Sanity categories always appear
  const availableCategories = Array.from(new Set(posts.map(p => p.c).filter(Boolean)));
  const tabs = ['הכל', ...(availableCategories.length > 0 ? availableCategories : ['מדריכים', 'מקרי בוחן', 'רגולציה', 'טיפים', 'השוואות'])];

  const filteredPosts = posts.filter(post => {
    if (activeTab !== 'הכל' && post.c !== activeTab) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = (post.t || '').toLowerCase().includes(q);
      const matchCategory = (post.c || '').toLowerCase().includes(q);
      const matchExcerpt = (post.excerpt || '').toLowerCase().includes(q);
      if (!matchTitle && !matchCategory && !matchExcerpt) {
        return false;
      }
    }
    return true;
  });

  const featuredPost = filteredPosts.find(p => p.featured) || filteredPosts[0];
  const sidebarPosts = filteredPosts.filter(p => p !== featuredPost).slice(0, 3);
  const gridPosts = filteredPosts.filter(p => p !== featuredPost).slice(3);

  return (
    <>
      <Helmet>
        <title>בלוג גידור — מדריכים, טיפים ומקרי בוחן | חזן גדרות</title>
        <meta name="description" content="מאמרים מקצועיים על גידור: איך לבחור גדר לאתר בנייה, תקן ישראלי 4273, איסכורית מול רשת, טעויות נפוצות ועוד. 24 שנות של ידע מהשטח." />
        <meta property="og:title" content="בלוג גידור — מדריכים וטיפים מחזן גדרות" />
        <meta property="og:description" content="מאמרים מקצועיים על גידור, תקנים, איסכורית מול רשת וטיפים מהשטח." />
        <meta property="og:url" content="https://hazan-fences.co.il/articles" />
        <meta property="og:image" content="https://hazan-fences.co.il/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="בלוג גידור — חזן גדרות" />
        <meta name="twitter:description" content="מאמרים ומדריכים מקצועיים בנושאי גידור ותקנים." />
        <meta name="twitter:image" content="https://hazan-fences.co.il/og-image.png" />
        <link rel="canonical" href="https://hazan-fences.co.il/articles" />
      </Helmet>
      <main id="main-content">
        <PageHero
          eyebrow="JOURNAL · מאמרים"
          title="מאמרים ומדריכים"
          titleAccent="מהשטח."
          subtitle="24 שנה של ידע. כל מה שרציתם לדעת על גידור — ולפעמים דברים שלא ידעתם שחשוב לשאול."
          photo={PHOTOS.blueprint}
          breadcrumbs={["בית", "מאמרים"]}
        />

        <section className="articles-content">
          <div className="container">
            <div className="articles-toolbar">
              <div className="articles-tabs" role="tablist" aria-label="סינון מאמרים לפי קטגוריה">
                {tabs.map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === t}
                    className={`articles-tab ${activeTab === t ? 'active' : ''}`}
                    onClick={() => setActiveTab(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <input
                type="search"
                className="articles-search"
                placeholder="חיפוש..."
                aria-label="חיפוש מאמרים"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {loading ? (
              <div style={{ padding: '60px 0', display: 'flex', flexDirection: 'column', gap: 32 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 32 }}>
                  <div style={{ height: 400, backgroundColor: 'rgba(11,13,16,0.08)', borderRadius: 4 }} />
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div style={{ height: 120, backgroundColor: 'rgba(11,13,16,0.08)', borderRadius: 4 }} />
                    <div style={{ height: 120, backgroundColor: 'rgba(11,13,16,0.08)', borderRadius: 4 }} />
                    <div style={{ height: 120, backgroundColor: 'rgba(11,13,16,0.08)', borderRadius: 4 }} />
                  </div>
                </div>
              </div>
            ) : filteredPosts.length > 0 ? (
              <>
                {/* Featured + Sidebar */}
                <div className="articles-featured-layout">
                  {featuredPost && (
                    <ScrollReveal>
                      <Link to={`/articles/${featuredPost.slug || featuredPost.id || 'how-to-choose-fence-2026'}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <div className="articles-featured" style={{ cursor: 'pointer' }}>
                          <PhotoCard src={featuredPost.photo} style={{ height: 400 }} alt={featuredPost.t}>
                            <div className="articles-featured-badge mono">FEATURED</div>
                          </PhotoCard>
                          <div className="articles-featured-info">
                            <div className="mono" style={{ color: 'var(--orange)', marginBottom: 8, fontSize: 13, letterSpacing: '0.05em' }}>
                              <span>{featuredPost.c?.toUpperCase()} · {featuredPost.d}</span>
                            </div>
                            <h2 className="articles-featured-title">{featuredPost.t}</h2>
                            <p className="articles-featured-desc">
                              {featuredPost.excerpt || "שבעה פרמטרים שחייבים לבחון לפני שמזמינים גדר לאתר בנייה. גובה, עומק עמוד, שיטת העיגון, מרחק בין הגדרות, ועוד."}
                            </p>
                            <div className="articles-read-more">קריאה מלאה {Icons.arrow(16)}</div>
                          </div>
                        </div>
                      </Link>
                    </ScrollReveal>
                  )}

                  <div className="articles-sidebar-list">
                    {sidebarPosts.map((post, i) => (
                      <ScrollReveal key={post.id || i} delay={i + 1}>
                        <Link to={`/articles/${post.slug || post.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                          <div className="articles-sidebar-item" style={{ cursor: 'pointer' }}>
                            <PhotoCard src={post.photo} style={{ height: 130, width: 130, flexShrink: 0 }} alt={post.t} />
                            <div>
                              <div className="mono articles-sidebar-cat">{post.c?.toUpperCase()} · {post.r}</div>
                              <div className="articles-sidebar-title">{post.t}</div>
                              <div className="articles-sidebar-date">{post.d}</div>
                            </div>
                          </div>
                        </Link>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>

                {/* Grid */}
                {gridPosts.length > 0 && (
                  <div className="articles-grid">
                    {gridPosts.map((post, i) => (
                      <ScrollReveal key={post.id || i}>
                        <Link to={`/articles/${post.slug || post.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                          <div className="articles-card" style={{ cursor: 'pointer' }}>
                            <PhotoCard src={post.photo} style={{ height: 220 }} alt={post.t} />
                            <div className="articles-card-info">
                              <div className="mono articles-card-cat">{post.c?.toUpperCase()} · {post.r}</div>
                              <div className="articles-card-title">{post.t}</div>
                              <div className="articles-card-date">{post.d}</div>
                            </div>
                          </div>
                        </Link>
                      </ScrollReveal>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '60px 0', opacity: 0.7 }}>
                לא נמצאו מאמרים המתאימים לחיפוש או לסינון שבחרתם.
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
