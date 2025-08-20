export default function Lightbox({ src, alt, onClose }) {
  if (!src) return null;
  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      <div className="lightbox" onClick={e=>e.stopPropagation()} style={{position:"relative"}}>
        <button className="lightbox-close" onClick={onClose}>Close ✕</button>
        <img src={src} alt={alt || ""} />
      </div>
    </div>
  );
}
