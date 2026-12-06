# חזן גדרות (`hazan_fences`)

אתר תדמית, קטלוג מוצרים, מחשבון השכרה ובלוג מקצועי עבור **חזן פתרונות בתנועה (חזן גדרות)**.

## טכנולוגיות מרכזיות

- **Frontend**: `React 19`, `Vite 8`, `React Router 7`, `react-helmet-async`
- **CMS**: `Sanity Studio v5` (בתיקיית `hazan-fences/`, פרויקט `yockmzpd`, דאטה-סט `production`)
- **Backend / API**: `Vercel Serverless Functions` (`api/contact.js`, `api/quote.js`)
- **Email Delivery**: `Resend`

## התקנה והרצה מקומית

### 1. אתר הראשי (Frontend)
```bash
npm install
cp .env.example .env
npm run dev
```

### 2. מערכת ניהול התוכן (Sanity Studio)
```bash
cd hazan-fences
npm install
npm run dev
```

## סקריפטים זמינים

| פקודה | תיאור |
| :--- | :--- |
| `npm run dev` | הפעלת שרת פיתוח מקומי (`Vite`) |
| `npm run build` | בניית גרסת Production לתיקיית `dist/` |
| `npm run preview` | תצוגה מקדימה מקומית של גרסת Production |
| `npm run lint` | הרצת בדיקת `ESLint` על `src/` ו-`api/` |

## משתני סביבה נדרשים (Vercel)

ראו [`.env.example`](.env.example) לפירוט המלא:
- `RESEND_API_KEY` — מפתח API של Resend (חובה לשליחת טפסים).
- `NOTIFY_EMAIL` — כתובת הדוא״ל שתקבל את הלידים.
- `FROM_EMAIL` — כתובת שולח מאומתת ב-Resend (בייצור חובה דומיין מאומת, למשל `leads@hazan-fences.co.il`).
- `VITE_SANITY_PROJECT_ID` / `VITE_SANITY_DATASET` — הגדרות Sanity (אופציונלי, קיימות ברירות מחדל).

## פריסה (Deployment)

הפרויקט מוגדר לפריסה אוטומטית ב-**Vercel** (כולל `vercel.json` לניתוב SPA וכותרות אבטחה).
לפני עלייה לאוויר בדומיין הייצור (`hazan-fences.co.il`), יש לוודא:
1. אימות דומיין השליחה ב-Resend והגדרת `FROM_EMAIL`.
2. הוספת `https://hazan-fences.co.il` ו-`https://www.hazan-fences.co.il` ב-CORS Origins של Sanity Manage, והסרת מקורות wildcard עם credentials.
