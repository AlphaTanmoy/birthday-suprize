
interface MediaDisplayProps {
  src?: string;
  alt: string;
  placeholder?: string;
  className?: string;
  priority?: boolean;
}

export default function MediaDisplay({
  src,
  alt,
  placeholder = "🥰",
  className = "",
}: MediaDisplayProps) {
  return (
    <div className={`media-container ${className}`}>
      {src ? (
        <img
          src={src}
          alt={alt}
          className="media-display-image"
        />
      ) : (
        <div className="media-placeholder">
          {placeholder}
        </div>
      )}
    </div>
  );
}
