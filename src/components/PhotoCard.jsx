export default function PhotoCard({ src, alt = "חזן גדרות", style, children, overlay, className = "", ...props }) {
  return (
    <div className={`photo-card ${className}`} style={style} {...props}>
      <img
        src={src}
        alt={alt || "חזן גדרות"}
        loading="lazy"
      />
      {overlay && <div className="photo-overlay" style={{ background: overlay }} />}
      {children}
    </div>
  );
}
