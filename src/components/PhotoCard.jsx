import { useState } from 'react';

const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&auto=format&fit=crop&q=80";

export default function PhotoCard({ src, alt = "חזן גדרות", style, children, overlay, className = "", ...props }) {
  const [failedSrc, setFailedSrc] = useState(null);

  const effectiveSrc = !src || failedSrc === src ? FALLBACK_IMAGE : src;

  const handleError = () => {
    if (src && failedSrc !== src) {
      setFailedSrc(src);
    }
  };

  return (
    <div className={`photo-card ${className}`} style={style} {...props}>
      <img
        src={effectiveSrc}
        alt={alt || "חזן גדרות"}
        loading="lazy"
        onError={handleError}
      />
      {overlay && <div className="photo-overlay" style={{ background: overlay }} />}
      {children}
    </div>
  );
}
