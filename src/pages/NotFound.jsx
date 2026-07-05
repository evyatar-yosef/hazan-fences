import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import './NotFound.css';

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 — העמוד לא נמצא | חזן גדרות</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <div className="not-found-container" dir="rtl">
        <div className="not-found-content">
          <div className="not-found-code">404</div>
          <div className="not-found-divider"></div>
          <h1 className="not-found-title">העמוד שחיפשתם אינו קיים</h1>
          <p className="not-found-text">
            ייתכן שהכתובת שונתה, הוסרה, או שלא הוקלדה נכון. נסו לחזור לדף הבית או ליצור עמנו קשר במידת הצורך.
          </p>
          <div className="not-found-actions">
            <Link to="/" className="btn btn-primary">חזרה לדף הבית</Link>
            <Link to="/contact" className="btn btn-secondary">צור קשר</Link>
          </div>
        </div>
      </div>
    </>
  );
}
