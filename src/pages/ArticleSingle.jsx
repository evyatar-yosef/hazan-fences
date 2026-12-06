import { useState, useEffect } from 'react';
import { useParams, Link, useOutletContext } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PageHero from '../components/PageHero';
import PhotoCard from '../components/PhotoCard';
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
    rawDate: "2026-04-12",
    r: "8 דק׳ קריאה",
    photo: PHOTOS.construction1,
    excerpt: "שבעה פרמטרים שחייבים לבחון לפני שמזמינים גדר לאתר בנייה: גובה, עומק עמוד, שיטת העיגון, עמידות ברוחות ותקן 4273.",
    paragraphs: [
      "בחירת גדר לאתר בנייה היא לא רק עניין של תיחום שטח — מדובר בקו ההגנה הראשון של האתר מבחינת בטיחות עובדים, עמידה בתקני משרד העבודה ומניעת גניבות ציוד.",
      "בשנת 2026, דרישות הרגולציה והפיקוח על אתרי בנייה בישראל הפכו למחמירות מאי פעם. קבלן שלא מעמיד גדר תקנית חשוף לקנסות כבדים של מפקחי עבודה ואף לצו סגירה מנהלי.",
      "להלן הפרמטרים הקריטיים בבחירת מערכת הגידור לאתר הבנייה שלך:"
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
    rawDate: "2026-04-03",
    r: "5 דק׳ קריאה",
    photo: PHOTOS.blueprint,
    excerpt: "כל הכללים, התקנות והחובות המשפטיות של קבלן ויזם לגבי גידור בטיחותי באתר בנייה פעיל.",
    paragraphs: [
      "תקן ישראלי 4273 קובע את ההנחיות המחייבות לגידור זמני וקבוע באתרי עבודה ותשתיות בישראל.",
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
    rawDate: "2026-03-28",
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
  },
  {
    id: "how-many-meters-calculator",
    slug: "how-many-meters-calculator",
    t: "כמה מטרים באמת צריך? מחשבון שימושי",
    c: "טיפים",
    d: "20 במרץ 2026",
    rawDate: "2026-03-20",
    r: "4 דק׳ קריאה",
    photo: PHOTOS.construction3,
    excerpt: "איך מחשבים היקף מדויק של אתר בנייה או אירוע, כולל פתחי כניסה, שערים ומרווח בטיחות.",
    paragraphs: [
      "אחת הטעויות הנפוצות ביותר בהזמנת גידור היא הערכה גסה של ההיקף, שמובילה לחוסר של 20–30 מטרים ביום ההתקנה או להזמנת יתר יקרה.",
      "חישוב נכון מתחיל ממדידת כל צלעות המגרש והפחתת רוחב שערי הכניסה לכלי רכב ולהולכי רגל."
    ],
    sections: [
      {
        h2: "נוסחת אצבע לחישוב מהיר",
        p: "קחו את ההיקף המדוד, הוסיפו 5% רזרבה לפינות ושיפועי קרקע, וסמנו מראש את מיקום שער המשאיות (6 מ׳) ושער העובדים (1.2 מ׳)."
      }
    ],
    tip: "אפשר להזין את ההיקף המשוער במחשבון ההשכרה שלנו ולקבל הערכת מחיר מיידית."
  },
  {
    id: "iskurit-vs-mesh",
    slug: "iskurit-vs-mesh",
    t: "איסכורית מול רשת — מה מתאים לאיזה פרויקט",
    c: "השוואות",
    d: "14 במרץ 2026",
    rawDate: "2026-03-14",
    r: "7 דק׳ קריאה",
    photo: PHOTOS.fenceMesh,
    excerpt: "השוואה מקצועית בין גדר איסכורית אטומה לבין גדר רשת מגולוונת: מחיר, עמידות ברוח, נראות ודרישות עירייה.",
    paragraphs: [
      "הבחירה בין גדר איסכורית אטומה לבין גדר רשת ניידת תלויה באופי הפרויקט, מיקומו העירוני ודרישות הרשות המקומית.",
      "במרכזי ערים וליד מוסדות חינוך נדרשת לעיתים קרובות גדר איסכורית אטומה למניעת אבק וחשיפה, בעוד שבפרויקטי תשתית פתוחים גדר רשת מספקת עמידות גבוהה יותר לרוחות ועלות נמוכה יותר."
    ],
    sections: [
      {
        h2: "מתי בוחרים איסכורית ומתי רשת?",
        p: "בחרו באיסכורית לפרויקטים ארוכי טווח באזורים עירוניים צפופים או כשנדרש מיתוג על הגדר. בחרו ברשת ניידת לעבודות קצרות, אירועים ושטחים חשופים לרוח."
      }
    ],
    tip: "בפרויקטים רבים משלבים איסכורית בחזית הפונה לרחוב ורשת בצדדים הפנימיים לחיסכון בעלויות."
  },
  {
    id: "10-common-fencing-mistakes",
    slug: "10-common-fencing-mistakes",
    t: "10 טעויות נפוצות בהזמנת גדר זמנית",
    c: "טיפים",
    d: "6 במרץ 2026",
    rawDate: "2026-03-06",
    r: "5 דק׳ קריאה",
    photo: PHOTOS.site1,
    excerpt: "מהזמנה ברגע האחרון ועד ויתור על תמיכות רוח ושילוט בטיחות — כך תימנעו מעיכובים וקנסות באתר.",
    paragraphs: [
      "הזמנת גדר זמנית נראית כמו סעיף פשוט בלו״ז הפרויקט, אך טעויות קטנות בשלב התכנון עלולות לעכב את פתיחת האתר.",
      "הכנו רשימה של הטעויות השכיחות ביותר שראינו ב-24 שנות עבודה בשטח — ואיך למנוע אותן מראש."
    ],
    sections: [
      {
        h2: "הטעויות הקריטיות ביותר",
        p: "אי-בדיקת תשתית הקרקע (אספלט מול עפר), שכחת מחברי ביטחון עליונים, אי-תכנון גישה למשאית מנוף ביום הפריקה, וויתור על תעודת ת״י 4273."
      }
    ],
    tip: "תאמו מדידת שטח עם נציג שלנו 72 שעות לפני העלייה לקרקע כדי להבטיח התקנה חלקה ביום אחד."
  }
];

function renderPortableText(blocks) {
  if (!Array.isArray(blocks) || blocks.length === 0) return null;

  return blocks.map((block, idx) => {
    if (block._type !== 'block' || !Array.isArray(block.children)) return null;
    const content = block.children.map((child, ci) => {
      let node = child.text || '';
      if (child.marks?.includes('strong')) node = <strong key={ci}>{node}</strong>;
      else if (child.marks?.includes('em')) node = <em key={ci}>{node}</em>;
      else node = <span key={ci}>{node}</span>;
      return node;
    });

    if (block.style === 'h2') return <h2 key={block._key || idx}>{content}</h2>;
    if (block.style === 'h3') return <h3 key={block._key || idx}>{content}</h3>;
    if (block.style === 'blockquote') {
      return <blockquote key={block._key || idx} className="article-excerpt-lead">{content}</blockquote>;
    }
    return <p key={block._key || idx}>{content}</p>;
  });
}

function toIsoDate(rawDate) {
  if (!rawDate) return '2026-04-12';
  const str = String(rawDate);
  if (/^\d{4}-\d{2}-\d{2}/.test(str)) return str.slice(0, 10);
  return '2026-04-12';
}

export default function ArticleSingle() {
  const { id } = useParams();
  const { settings } = useOutletContext() || {};
  const [article, setArticle] = useState(null);
  const [allArticles, setAllArticles] = useState(DEFAULT_ARTICLES);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const phone = settings?.phone || CONTACT_INFO.phone;

  useEffect(() => {
    sanityService.getArticles().then(data => {
      if (data && data.length > 0) {
        setAllArticles(data);
        const found = data.find(a => a.id === id || a.slug === id);
        if (found) {
          setArticle(found);
          setLoading(false);
          return;
        }
      }
      const foundMock = DEFAULT_ARTICLES.find(a => a.id === id || a.slug === id) || DEFAULT_ARTICLES[0];
      setArticle(foundMock);
      setLoading(false);
    });
  }, [id]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable (e.g. non-HTTPS context)
    }
  };

  if (loading || !article) {
    return (
      <main id="main-content" className="article-single-page">
        <div className="container" style={{ padding: '100px 0', textAlign: 'center' }}>
          <div className="mono">טוען מאמר...</div>
        </div>
      </main>
    );
  }

  const articleSlug = article.slug || article.id || id;
  const currentUrl = `https://hazan-fences.co.il/articles/${articleSlug}`;
  const relatedArticles = allArticles.filter(a => (a.slug || a.id) !== articleSlug).slice(0, 2);
  const hasSanityBlocks = Array.isArray(article.content) && article.content.length > 0;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.t || article.title,
    "description": article.excerpt,
    "image": article.photo || article.image || PHOTOS.blueprint,
    "datePublished": toIsoDate(article.rawDate || article.d),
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
        "url": "https://hazan-fences.co.il/og-image.png"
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

      <main id="main-content" className="article-single-page">
        <PageHero
          eyebrow={`JOURNAL · ${article.c || 'מדריכים'}`}
          title={article.t || article.title}
          subtitle={article.excerpt}
          photo={article.photo || PHOTOS.blueprint}
          breadcrumbs={[
            { label: "בית", to: "/" },
            { label: "מאמרים", to: "/articles" },
            { label: article.c || "מאמר" }
          ]}
        />

        <div className="container" style={{ marginTop: 48 }}>
          <div className="article-main-layout">
            {/* Main Content */}
            <article className="article-content-body">
              <div className="article-meta-bar mono">
                <span className="article-category-badge">{article.c || 'מדריך'}</span>
                <span>📅 {article.d || 'אפריל 2026'}</span>
                <span>⏱️ {article.r || '5 דק׳ קריאה'}</span>
              </div>

              {article.excerpt && (
                <div className="article-excerpt-lead">
                  {article.excerpt}
                </div>
              )}

              {hasSanityBlocks ? (
                renderPortableText(article.content)
              ) : (
                <>
                  {article.paragraphs?.map((p, index) => (
                    <p key={index}>{p}</p>
                  ))}

                  {article.sections?.map((sec, index) => (
                    <div key={index}>
                      <h2>{sec.h2}</h2>
                      <p>{sec.p}</p>
                    </div>
                  ))}

                  {!article.sections && !article.paragraphs && (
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
                </>
              )}

              {/* Expert Tip Box */}
              <div className="article-callout-box">
                <div className="article-callout-title">
                  💡 טיפ מקצועי מחזן גדרות
                </div>
                <p className="article-callout-text">
                  {article.tip || "לפני תחילת פרויקט, מומלץ להזמין הנדסאי שטח למדידה מדויקת של תוואי הקרקע. תכנון מוקדם חוסך עד 20% בעלויות הגידור והתקנה."}
                </p>
              </div>

              {/* Author Info Card */}
              <div className="article-author-card">
                <div className="article-author-avatar">ח</div>
                <div>
                  <div className="article-author-name">צוות המומחים של חזן גדרות</div>
                  <div className="article-author-bio">24 שנות ניסיון באספקה, התקנה ופירוק גדרות לאתרי בנייה ותשתיות בכל הארץ.</div>
                </div>
              </div>

              {/* Share & Actions */}
              <div className="article-actions-bar">
                <Link to="/articles" className="btn btn-secondary">
                  ← חזרה לכל המאמרים
                </Link>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="button" className="article-share-btn" onClick={handleCopyLink}>
                    {copied ? '✓ הקישור הועתק!' : '🔗 העתק קישור'}
                  </button>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`קראתי מאמר מעניין: ${article.t} ${currentUrl}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="article-share-btn"
                  >
                    💬 שתף בוואטסאפ
                  </a>
                </div>
              </div>
            </article>

            {/* Sidebar Sticky Widget */}
            <aside className="article-sidebar-sticky">
              <div className="article-cta-widget">
                <div className="mono" style={{ color: 'var(--orange)', fontSize: 12, marginBottom: 8 }}>CTA · ייעוץ חינם</div>
                <h3 className="article-cta-title">צריכים גדר לאתר הבנייה?</h3>
                <p className="article-cta-desc">
                  צוות המתקינים של חזן גדרות עומד לרשותכם. אספקה ב-24 שעות בכל הארץ.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <a href={`tel:${phone}`} className="btn btn-orange" style={{ textAlign: 'center' }}>
                    📞 חייג עכשיו {phone}
                  </a>
                  <Link to="/rental" className="btn btn-secondary" style={{ textAlign: 'center' }}>
                    🧮 מחשבון השכרה
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <section className="related-articles-section">
              <h2 className="related-articles-heading">
                מאמרים <strong>נוספים בנושא:</strong>
              </h2>
              <div className="related-articles-grid">
                {relatedArticles.map((rel) => (
                  <Link to={`/articles/${rel.slug || rel.id}`} key={rel.id} className="related-article-card">
                    <PhotoCard src={rel.photo} style={{ height: 180 }} alt={rel.t} />
                    <div style={{ padding: '16px 0' }}>
                      <div className="mono" style={{ color: 'var(--orange)', fontSize: 12, marginBottom: 4 }}>{rel.c} · {rel.r}</div>
                      <h3 className="related-article-title">{rel.t}</h3>
                      <div className="related-article-date">{rel.d}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  );
}
