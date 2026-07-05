import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          padding: '60px 20px',
          textAlign: 'center',
          backgroundColor: '#0b0d10',
          color: '#ffffff',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'Heebo, sans-serif'
        }} dir="rtl">
          <div style={{
            fontSize: '72px',
            color: '#f39c12',
            fontWeight: 'bold',
            marginBottom: '20px'
          }}>⚠</div>
          <h1 style={{ fontSize: '32px', marginBottom: '16px', fontWeight: '800' }}>משהו השתבש בעיבוד העמוד</h1>
          <p style={{ opacity: 0.8, maxWidth: '500px', lineHeight: 1.6, marginBottom: '32px' }}>
            אירעה שגיאה בלתי צפויה במערכת. אנו מתנצלים על אי הנוחות. אנא נסה לרענן את העמוד או לפנות אלינו טלפונית.
          </p>
          <div style={{ display: 'flex', gap: '16px' }}>
            <button
              onClick={() => window.location.reload()}
              style={{
                background: '#f39c12',
                color: '#0b0d10',
                border: 'none',
                padding: '12px 24px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: 'background 0.2s'
              }}
            >
              רענן עמוד
            </button>
            <a
              href="/"
              style={{
                background: 'transparent',
                color: '#ffffff',
                border: '1px solid rgba(255,255,255,0.2)',
                padding: '12px 24px',
                fontSize: '16px',
                fontWeight: 'bold',
                textDecoration: 'none',
                cursor: 'pointer'
              }}
            >
              חזרה לבית
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
