
"use client";

import Image from "next/image";

interface MediaDisplayProps {
  src?: string;
  alt?: string;
  placeholder?: string;
  className?: string;
  priority?: boolean;
}

export default function MediaDisplay({
  src,
  alt = "Birthday surprise",
  placeholder = "🎁",
  className = "",
  priority = false,
}: MediaDisplayProps) {
  return (
    <div className={`media-container ${className}`}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          priority={priority}
          sizes="(max-width: 600px) 240px, 280px"
          style={{ objectFit: "cover" }}
        />
      ) : (
        <div
          className="media-placeholder"
          role="img"
          aria-label={alt}
        >
          {placeholder}
        </div>
      )}
    </div>
  );
}
