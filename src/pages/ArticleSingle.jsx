import { useState, useEffect } from 'react';
import { useParams, Link, useOutletContext } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PageHero from '../components/PageHero';
import PhotoCard from '../components/PhotoCard';
import ScrollReveal from '../components/ScrollReveal';
import Icons from '../components/Icons';
import { sanityService } from '../services/sanityService';
import { PHOTOS, CONTACT_INFO } from '../data/siteData';
import './ArticleSingle.css';

const DEFAULT_ARTICLES = [
  {
    id: "how-to-choose-fence-2026",
    slug: "how-to-choose-fence-2026",
    t: "איך בוחרים גדר לאתר בנייה? מדריך 2026",
    c: "מדריכים",
    d: "12 באפריל 2026",
    r: "8 דק׳ קריאה",
    photo: PHOTOS.construction1,
    excerpt: "שבעה פרמטרים שחייבים לבחון לפני שמזמינים גדר לאתר בנייה: גובה, עומק עמוד, שיטת העיגון, עמידות ברוחות ותקן 4273.",
    paragraphs: [
      "בחירת גדר לאתר בנייה היא לא רק עניין של תיחום שטח — מדובר בקו ההגנה הראשון של האתר מבחינת בטיחות עובדים, עמידה בתקני משרד העבודה ומניעת גניבות ציוד.",
      "בשנת 2026, דרישות הרגולציה והפיקוח על אתרי בנייה בישראל הפכו למחמירות מאי פעם. קבלן שלא מעמיד גדר תקנית חשוף לקנסות כבדים של מפקחי עבודה ואף לצו סגירה מנהלי.",
      "להלן 5 הפרמטרים הקריטיים בבחירת מערכת הגידור לאתר הבנייה שלך:"
    ],
    sections: [
      {
        h2: "1. גובה הגדר וסוג החסימה",
        p: "לפי תקנות בטיחות בעבודה (עבודות בנייה), אתר בנייה פעיל חייב להיות מגודר בגדר שגובהה אינו פחות מ-2.0 מטרים. במתחמים צפופים במרכזי ערים מומלץ לעבור לגדר בגובה 2.4 מטרים או גדר איסכורית אטומה למניעת מעבר אבק ומפגעים לסביבה."
      },
      {
        h2: "2. סוג הבסיס והיציבות ברוחות",
        p: "רוחות חזקות הן הגורם המסוכן ביותר לקריסת גדרות זמניות. מומלץ לעשות שימוש ברגליות פלסטיק ממוחזר כבדות (משקל 25-30 ק״ג ליחידה) בשילוב מחברי מיתר עליונים. באתרים החשופים לרוחות עזות, יש צורך במוטות תמיכה אלכסוניים (Bracing) המעוגנים בקרקע."
      },
      {
        h2: "3. עמידה בתקן ישראלי ת״י 4273",
        p: "תקן 4273 מגדיר את הדרישות המכאניות מגדרות בטיחות ולוחות רשת. וודאו שספק הגידור שלכם מספק תעודת בדיקה בתוקף. כל מוצרי חזן גדרות עומדים בתקן זה ומיוצרים מפלדה מגולוונת חמה למניעת חלודה."
      },
      {
        h2: "4. השכרה מול רכישה — מה משתלם יותר?",
        p: "לפרויקטים שמשכם עד 24 חודשים — השכרה היא הפתרון הכלכלי הנכון ביותר. היא כוללת אספקה, תחזוקה ופירוק בסיום הפרויקט, מבלי שתצטרכו לשכור מחסנים לאחסון הציוד בין הפרויקטים."
      }
    ],
    tip: "טיפ ממומחי חזן גדרות: תמיד תכננו את שער הכניסה הנגרר מראש. שער רחב של 6 מטרים ימנע עיכובים וכניסה מסובכת של מערבלים ומשאיות בטון."
  },
  {
    id: "israeli-standard-4273",
    slug: "israeli-standard-4273",
    t: "תקן ישראלי 4273 — מה באמת חייבים לדעת",
    c: "רגולציה",
    d: "3 באפריל 2026",
    r: "5 דק׳ קריאה",
    photo: PHOTOS.blueprint,
    excerpt: "כל הכללים, התקנות והחובות המשפטיות של קבלן ויזם לגבי גידור בטיחותי באתר בנייה פעיל.",
    paragraphs: [
      "תקן ישראלי 4273 קובע את הנחיות המחייבות לגידור זמני וקבוע באתרי עבודה ותשתיות בישראל.",
      "אי ידיעת החוק אינה פוטרת מעונש. מפקחי מינהל הבטיחות והבריאות התעסוקתית מבצעים ביקורות פתע תכופות באתרי בנייה."
    ],
    sections: [
      {
        h2: "מהם עיקרי הדרישות בתקן 4273?",
        p: "התקן מתייחס לעובי התיל, מרחק בין המיתרים, עמידות בפני נגיחה ועמידות בפני קורוזיה. גדר שאינה מגולוונת כהלכה מחלידה תוך מספר חודשים ומאבדת מעל 40% מחוזקה המבני."
      }
    ],
    tip: "מומלץ לבקש מספק הגידור טופס אישור התקנה חתום על ידי הנדסאי או מנהל עבודה מוסמך."
  },
  {
    id: "festival-fencing-lessons",
    slug: "festival-fencing-lessons",
    t: "גידור פסטיבל: לקחים מפסטיבל האביב",
    c: "מקרי בוחן",
    d: "28 במרץ 2026",
    r: "6 דק׳ קריאה",
    photo: PHOTOS.event,
    excerpt: "איך מנהלים 2,000 מטר רץ של גדרות באירוע המוני תחת כיפת השמיים תוך עמידה בהנחיות המשטרה וכיבוי אש.",
    paragraphs: [
      "ניהול הקהל באירועים המוניים מציב אתגר מורכב: מצד אחד יצירת מתחמים מוגדרים, ומאידך שמירה על מעברי חירום ופינוי מהיר בשעת צורך.",
      "בפסטיבל האביב 2026 סיפקה חזן גדרות מעל 2,000 מטר של גדרות קלות ומחסומי קהל מחוזקים."
    ],
    sections: [
      {
        h2: "חלוקה לאזורים (Zoning)",
        p: "יצירת וויסות עומסים בכניסות על ידי מחסומי קהל 'גמישים' מנעה צווארי בקבוק ואפשרה בידוק ביטחוני מהיר של מעל 15,000 מבקרים בשעה."
      }
    ],
    tip: "באירועים המוניים — תמיד השתמשו במחסומים בעלי בסיס שטוח למניעת מעידות של קהל."
  }
];

export default function ArticleSingle() {
  const { id } = useParams();
  const { settings } = useOutletContext() || {};
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const phone = settings?.phone || CONTACT_INFO.phone;
  const whatsapp = settings?.whatsapp || CONTACT_INFO.whatsapp;

  useEffect(() => {
    sanityService.getArticles().then(data => {
      if (data && data.length > 0) {
        const found = data.find(a => a.id === id || a.slug === id);
        if (found) {
          setArticle(found);
          setLoading(false);
          return;
        }
      }
      // Fallback matching
      const foundMock = DEFAULT_ARTICLES.find(a => a.id === id || a.slug === id) || DEFAULT_ARTICLES[0];
      setArticle(foundMock);
      setLoading(false);
    });
  }, [id]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  if (loading || !article) {
    return (
      <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>
        <div className="mono">טוען מאמר...</div>
      </div>
    );
  }

  const currentUrl = `https://hazan-fences.co.il/articles/${article.id || id}`;
  const relatedArticles = DEFAULT_ARTICLES.filter(a => a.id !== article.id).slice(0, 2);

  // Structured Data (JSON-LD) for Google SEO Article Schema
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.t || article.title,
    "description": article.excerpt,
    "image": article.photo || article.image || PHOTOS.blueprint,
    "datePublished": article.d || "2026-04-12",
    "author": {
      "@type": "Organization",
      "name": "חזן גדרות",
      "url": "https://hazan-fences.co.il"
    },
    "publisher": {
      "@type": "Organization",
      "name": "חזן גדרות",
      "logo": {
        "@type": "ImageObject",
        "url": "https://hazan-fences.co.il/favicon.svg"
      }
    },
    "mainEntityOfPage": currentUrl
  };

  return (
    <>
      <Helmet>
        <title>{`${article.t || article.title} | בלוג חזן גדרות`}</title>
        <meta name="description" content={article.excerpt || "מאמר מקצועי מבית חזן גדרות"} />
        <meta property="og:title" content={article.t || article.title} />
        <meta property="og:description" content={article.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={currentUrl} />
        <meta property="og:image" content={article.photo || PHOTOS.blueprint} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.t || article.title} />
        <meta name="twitter:description" content={article.excerpt} />
        <meta name="twitter:image" content={article.photo || PHOTOS.blueprint} />
        <link rel="canonical" href={currentUrl} />
        <script type="application/ld+json">
          {JSON.stringify(articleSchema)}
        </script>
      </Helmet>

      <main className="article-single-page">
        <PageHero
          eyebrow={`JOURNAL · ${article.c || 'מדריכים'}`}
          title={article.t || article.title}
          subtitle={article.excerpt}
          photo={article.photo || PHOTOS.blueprint}
          breadcrumbs={["בית", "מאמרים", article.c || "מאמר"]}
        />

        <div className="container" style={{ marginTop: 40 }}>
          <div className="article-main-layout">
            
            {/* Main Content */}
            <article className="article-content-body">
              <div className="article-meta-bar mono">
                <span className="article-category-badge">{article.c || 'מדריך'}</span>
                <span>📅 {article.d || 'אפריל 2026'}</span>
                <span>⏱️ {article.r || '5 דק׳ קריאה'}</span>
              </div>

              <div className="article-excerpt-lead">
                {article.excerpt}
              </div>

              {article.paragraphs?.map((p, index) => (
                <p key={index}>{p}</p>
              ))}

              {article.sections?.map((sec, index) => (
                <div key={index}>
                  <h2>{sec.h2}</h2>
                  <p>{sec.p}</p>
                </div>
              ))}

              {/* Default detailed content if mock */}
              {!article.sections && (
                <>
                  <h2>דגשים מרכזיים בגידור אתר בנייה</h2>
                  <p>
                    בעת תכנון הגידור ההיקפי, יש לתת דגש מיוחד על יציבות המערכת בתנאי שטח משתנים, נגישות רכבי חירום וסימון אזהרה בולט.
                  </p>
                  <h2>תקן 4273 ובטיחות העובדים</h2>
                  <p>
                    שימוש ברשתות מגולוונות חמות מבטיח עמידות לאורך זמן, מונע חלודה ושומר על חזות מקצועית של האתר מול יזמים ומפקחי עבודה.
                  </p>
                </>
              )}

              {/* Expert Tip Box */}
              <div className="article-callout-box">
                <div className="article-callout-title">
                  💡 טיפ מקצועי מחזן גדרות
                </div>
                <p style={{ margin: 0, fontSize: 15, color: '#eee' }}>
                  {article.tip || "לפני תחילת פרויקט, מומלץ להזמין הנדסאי שטח למדידה מדויקת של תוואי הקרקע. תכנון מוקדם חוסך עד 20% בעלויות הגידור והתקנה."}
                </p>
              </div>

              {/* Author Info Card */}
              <div className="article-author-card">
                <div className="article-author-avatar">ח</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16, color: '#fff' }}>צוות המומחים של חזן גדרות</div>
                  <div style={{ fontSize: 13, color: '#aaa', marginTop: 2 }}>24 שנות ניסיון בהספקה, התקנה ופירוק גדרות לאתרי בנייה ותשתיות בכל הארץ.</div>
                </div>
              </div>

              {/* Share & Actions */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, paddingTop: 24, borderTop: '1px solid #222' }}>
                <Link to="/articles" className="btn btn-secondary" style={{ textDecoration: 'none' }}>
                  ← חזרה לכל המאמרים
                </Link>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button className="article-share-btn" onClick={handleCopyLink}>
                    {copied ? '✓ הקישור הועתק!' : '🔗 העתק קישור'}
                  </button>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`קראתי מאמר מעניין: ${article.t} ${currentUrl}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="article-share-btn"
                    style={{ textDecoration: 'none' }}
                  >
                    💬 שתף בוואטסאפ
                  </a>
                </div>
              </div>
            </article>

            {/* Sidebar Sticky Widget */}
            <aside className="article-sidebar-sticky">
              <div className="article-cta-widget">
                <div className="mono" style={{ color: 'var(--brand-orange)', fontSize: 12, marginBottom: 8 }}>CTA · ייעוץ חינם</div>
                <h3 className="article-cta-title">צריכים גדר לאתר הבנייה?</h3>
                <p className="article-cta-desc">
                  צוות המתקינים של חזן גדרות עומד לרשותכם. אספקה ב-24 שעות בכל הארץ.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <a href={`tel:${phone}`} className="btn btn-primary" style={{ textDecoration: 'none', textAlign: 'center' }}>
                    📞 חייג עכשיו {phone}
                  </a>
                  <Link to="/rental" className="btn btn-secondary" style={{ textDecoration: 'none', textAlign: 'center' }}>
                    🧮 מחשבון השכרה
                  </Link>
                </div>
              </div>
            </aside>

          </div>

          {/* Related Articles */}
          <section className="related-articles-section">
            <h3 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24, color: '#fff' }}>
              מאמרים <strong>נוספים בנושא:</strong>
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
              {relatedArticles.map((rel) => (
                <Link to={`/articles/${rel.id}`} key={rel.id} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <PhotoCard src={rel.photo} style={{ height: 180 }} alt={rel.t} />
                  <div style={{ padding: '16px 0' }}>
                    <div className="mono" style={{ color: 'var(--brand-orange)', fontSize: 12, marginBottom: 4 }}>{rel.c} · {rel.r}</div>
                    <h4 style={{ fontSize: 18, fontWeight: 700, color: '#fff', margin: '4px 0 8px' }}>{rel.t}</h4>
                    <div style={{ fontSize: 13, color: '#888' }}>{rel.d}</div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

        </div>
      </main>
    </>
  );
}
