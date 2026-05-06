"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type ImageWithFallbackProps = ImageProps & {
  fallbackLabel?: string;
};

export function ImageWithFallback({ fallbackLabel, alt, className, ...props }: ImageWithFallbackProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`image-fallback flex h-full w-full items-end p-5 text-left text-sm font-medium text-cream ${className ?? ""}`}
        role="img"
        aria-label={alt}
      >
        <span className="rounded-full bg-charcoal/35 px-4 py-2 backdrop-blur">
          {fallbackLabel ?? "Imagen real pendiente"}
        </span>
      </div>
    );
  }

  return <Image {...props} alt={alt} className={className} onError={() => setFailed(true)} />;
}
