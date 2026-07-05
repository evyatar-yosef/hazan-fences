import { Helmet } from 'react-helmet-async';
import PageHero from '../components/PageHero';

export default function Privacy() {
  return (
    <>
      <Helmet>
        <title>מדיניות פרטיות — חזן גדרות</title>
        <meta name="description" content="מדיניות הפרטיות של חזן גדרות — שמירה על פרטיות המשתמשים, שימוש בעוגיות, אבטחת מידע ואיסוף נתונים." />
        <link rel="canonical" href="https://hazan-fences.co.il/privacy" />
      </Helmet>
      <main>
        <PageHero
          eyebrow="PRIVACY · פרטיות"
          title="מדיניות"
          titleAccent="פרטיות."
          subtitle="השמירה על הפרטיות שלכם חשובה לנו. להלן פירוט אופן הטיפול במידע."
          breadcrumbs={["בית", "מדיניות פרטיות"]}
        />
        <section style={{ padding: '60px 0', background: 'var(--paper)', color: 'var(--ink)' }}>
          <div className="container" style={{ maxWidth: '800px', lineHeight: '1.8' }}>
            <h2>1. איסוף המידע</h2>
            <p>
              אנו אוספים מידע שאתה בוחר למסור לנו באמצעות טפסי יצירת הקשר והשכרת הגדרות באתר. מידע זה כולל את שמך המלא, מספר הטלפון, כתובת הדואר האלקטרוני ופרטים אודות הפרויקט שלך.
            </p>
            <h2>2. שימוש במידע</h2>
            <p>
              המידע שנאסף משמש אך ורק לצורך מתן מענה לפנייתך, אספקת הצעות מחיר, יצירת קשר לתיאום פרויקטים ושיפור השירות שלנו. איננו משתפים מידע זה עם צדדים שלישיים למטרות שיווקיות.
            </p>
            <h2>3. אבטחת מידע</h2>
            <p>
              אנו מיישמים אמצעי אבטחת מידע קפדניים כדי להגן על המידע האישי שלך מפני גישה בלתי מורשית, שינוי או חשיפה.
            </p>
            <h2>4. יצירת קשר</h2>
            <p>
              אם יש לך שאלות כלשהן לגבי מדיניות פרטיות זו, תוכל לפנות אלינו באמצעות הדוא"ל: info@hazan-fences.co.il.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
