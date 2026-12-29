"use client";

import { useState, type ReactNode } from "react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  /** Rendered when the image is missing or fails to load. */
  fallback: ReactNode;
}

/** <img> that swaps to a designed fallback instead of a broken icon. */
export function SafeImage({ src, alt, className, fallback }: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) return <>{fallback}</>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} loading="lazy" />;
}
