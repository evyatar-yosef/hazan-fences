import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import PageHero from '../components/PageHero';
import PhotoCard from '../components/PhotoCard';
import ScrollReveal from '../components/ScrollReveal';
import { sanityService } from '../services/sanityService';
import { PHOTOS } from '../data/siteData';
import './Projects.css';

const ALL_MOCK_PROJECTS = [
  { id: 1, name: "מגדלי אקרו תל אביב", client: "שיכון ובינוי", scope: "2,400 מ׳ גידור היקפי", dur: "14 חודשים", photo: PHOTOS.construction1, type: "בנייה" },
  { id: 2, name: "מחלף גליל ים", client: "נתיבי ישראל", scope: "1,800 מ׳ גדר בטיחות", dur: "8 חודשים", photo: PHOTOS.road, type: "תשתיות" },
  { id: 3, name: "פסטיבל אביב פארק", client: "הפקות שרף", scope: "כ-950 מ׳ גידור אירוע", dur: "3 ימים", photo: PHOTOS.event, type: "אירועים" },
  { id: 4, name: "שכונת סביון החדשה", client: "אשטרום", scope: "3,100 מ׳ + 4 שערים", dur: "22 חודשים", photo: PHOTOS.site1, type: "בנייה" },
  { id: 5, name: "קו מטרו M3 — קטע 4", client: "דניה סיבוס", scope: "2×1,200 מ׳ איסכורית", dur: "פרויקט פעיל", photo: PHOTOS.construction3, type: "תשתיות" },
  { id: 6, name: "אולימפיאדת נוער 2026", client: "משרד הספורט", scope: "כ-2,000 מ׳ גידור", dur: "5 ימים", photo: PHOTOS.crane, type: "אירועים" },
  { id: 7, name: "פרויקט מגורים הרצליה", client: "תדהר", scope: "1,500 מ׳ גידור רשת", dur: "12 חודשים", photo: PHOTOS.construction2, type: "בנייה" },
  { id: 8, name: "כביש 6 צפון", client: "נתיבי איילון", scope: "4,200 מ׳ גדר זמנית", dur: "18 חודשים", photo: PHOTOS.road, type: "תשתיות" },
  { id: 9, name: "מרתון תל אביב", client: "עיריית תל אביב", scope: "3,500 מ׳ מחסומי קהל", dur: "יום אחד", photo: PHOTOS.event, type: "אירועים" },
  { id: 10, name: "מתחם הייטק מתם חיפה", client: "מבנה", scope: "900 מ׳ גדר איסכורית", dur: "6 חודשים", photo: PHOTOS.blueprint, type: "בנייה" },
  { id: 11, name: "שדרוג מסילת הרכבת לוד", client: "רכבת ישראל", scope: "2,500 מ׳ גדר בטיחות", dur: "10 חודשים", photo: PHOTOS.fenceNight, type: "תשתיות" },
  { id: 12, name: "פסטיבל הג'אז אילת", client: "פורום הפקות", scope: "1,200 מ׳ גדר רשת", dur: "4 ימים", photo: PHOTOS.fenceMesh, type: "אירועים" },
];

function getProjectSortValue(proj, fallbackIdx) {
  if (proj.createdAt) {
    const ts = Date.parse(proj.createdAt);
    if (!Number.isNaN(ts)) return ts;
  }
  if (typeof proj.id === 'number') return proj.id;
  return fallbackIdx;
}

function formatProjectCode(proj, index) {
  if (typeof proj.id === 'number') {
    return `#${String(1800 + proj.id).padStart(4, '0')}`;
  }
  return `#${String(1801 + index).padStart(4, '0')}`;
}

export default function Projects() {
  const [projectsList, setProjectsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState('הכל');
  const [visibleCount, setVisibleCount] = useState(6);
  const [sortBy, setSortBy] = useState('newest'); // newest | oldest | name

  useEffect(() => {
    sanityService.getProjects().then(data => {
      if (data && data.length > 0) {
        setProjectsList(data);
      } else {
        setProjectsList(ALL_MOCK_PROJECTS);
      }
      setLoading(false);
    });
  }, []);

  const dynamicTypes = Array.from(new Set(projectsList.map(p => p.type).filter(Boolean)));
  const filterOptions = ['הכל', ...(dynamicTypes.length > 0 ? dynamicTypes : ['בנייה', 'תשתיות', 'אירועים'])];

  const filtered = projectsList.filter(p => filterType === 'הכל' || p.type === filterType);

  const sortedAndFiltered = [...filtered]
    .map((proj, idx) => ({ proj, idx }))
    .sort((a, b) => {
      if (sortBy === 'newest') return getProjectSortValue(b.proj, b.idx) - getProjectSortValue(a.proj, a.idx);
      if (sortBy === 'oldest') return getProjectSortValue(a.proj, a.idx) - getProjectSortValue(b.proj, b.idx);
      if (sortBy === 'name') return (a.proj.name || '').localeCompare(b.proj.name || '', 'he');
      return 0;
    })
    .map(item => item.proj);

  const displayedProjects = sortedAndFiltered.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 6);
  };

  const toggleSort = () => {
    if (sortBy === 'newest') setSortBy('oldest');
    else if (sortBy === 'oldest') setSortBy('name');
    else setSortBy('newest');
  };

  const sortLabel = sortBy === 'newest' ? 'חדש ביותר' : sortBy === 'oldest' ? 'ישן ביותר' : 'שם';

  return (
    <>
      <Helmet>
        <title>פרויקטים נבחרים — גידור אתרי בנייה ואירועים | חזן גדרות</title>
        <meta name="description" content="מעל מ-1,800 פרויקטי גידור בישראל. אתרי בנייה, תשתיות, אירועים ופסטיבלים. לקוחות כגון: שיכון ובינוי, אריאל, סולל בניין, פרויקטי רכבת." />
        <meta property="og:title" content="פרויקטים — חזן גדרות" />
        <meta property="og:description" content="מעל מ-1,800 פרויקטי גידור בישראל. אתרי בנייה, תשתיות, אירועים ופסטיבלים." />
        <meta property="og:url" content="https://hazan-fences.co.il/projects" />
        <meta property="og:image" content="https://hazan-fences.co.il/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="פרויקטים — חזן גדרות" />
        <meta name="twitter:description" content="מעל מ-1,800 פרויקטי גידור בישראל." />
        <meta name="twitter:image" content="https://hazan-fences.co.il/og-image.png" />
        <link rel="canonical" href="https://hazan-fences.co.il/projects" />
      </Helmet>
      <main id="main-content">
        <PageHero
          eyebrow="PROJECTS · פרויקטים"
          title="1,847 פרויקטים."
          titleAccent="בחרנו 24."
          subtitle="מאתרי בנייה בגובה 80 קומות ועד פסטיבלי תרבות במדבר — חזן גידרה את זה."
          photo={PHOTOS.crane}
          breadcrumbs={["בית", "פרויקטים"]}
        />

        <section className="proj-filters">
          <div className="container">
            <div className="proj-toolbar">
              <div className="proj-filter-buttons">
                {filterOptions.map((type) => {
                  const count = type === 'הכל'
                    ? projectsList.length
                    : projectsList.filter(p => p.type === type).length;
                  return (
                    <button
                      key={type}
                      type="button"
                      className={`proj-filter-btn ${filterType === type ? 'active' : ''}`}
                      onClick={() => { setFilterType(type); setVisibleCount(6); }}
                    >
                      {type} ({count})
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                className="proj-sort mono"
                onClick={toggleSort}
              >
                SORT · {sortLabel} ↓
              </button>
            </div>
          </div>
        </section>

        <section className="proj-grid-section">
          <div className="container">
            <div className="proj-grid">
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="proj-card" style={{ opacity: 0.5, pointerEvents: 'none' }}>
                    <div style={{ height: 240, backgroundColor: 'rgba(11,13,16,0.08)', borderRadius: 4 }} />
                    <div className="proj-card-info">
                      <div style={{ height: 14, width: '40%', backgroundColor: 'rgba(11,13,16,0.12)', marginBottom: 12, borderRadius: 2 }} />
                      <div style={{ height: 20, width: '70%', backgroundColor: 'rgba(11,13,16,0.08)', marginBottom: 16, borderRadius: 2 }} />
                    </div>
                  </div>
                ))
              ) : displayedProjects.length > 0 ? (
                displayedProjects.map((proj, i) => (
                  <ScrollReveal key={proj.id} delay={Math.min(i % 3 + 1, 3)}>
                    <div className="proj-card">
                      <PhotoCard src={proj.photo} style={{ height: 240 }} alt={proj.name}>
                        <div className="proj-card-badge mono">{proj.type}</div>
                      </PhotoCard>
                      <div className="proj-card-info">
                        <div className="mono proj-card-meta">{formatProjectCode(proj, i)} · {proj.client}</div>
                        <div className="proj-card-name">{proj.name}</div>
                        <div className="proj-card-details mono">
                          <div><div className="proj-detail-label">SCOPE</div><div className="proj-detail-value">{proj.scope}</div></div>
                          <div><div className="proj-detail-label">DURATION</div><div className="proj-detail-value">{proj.dur}</div></div>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                ))
              ) : (
                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px 0', opacity: 0.7 }}>
                  לא נמצאו פרויקטים המתאימים לסינון הנבחר.
                </div>
              )}
            </div>
            {visibleCount < sortedAndFiltered.length && (
              <div className="proj-load-more">
                <button type="button" className="btn btn-secondary" onClick={handleLoadMore}>טען עוד פרויקטים ↓</button>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
