"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Operator } from "@/lib/operators";

export default function BrandLogo({ operator, large }: { operator: Operator; large?: boolean }) {
  const [hasImage, setHasImage] = useState(true);
  const imgRef = useRef<HTMLImageElement>(null);
  const style = { "--brand-bg": operator.brandBg, "--brand-fg": operator.brandFg } as CSSProperties;

  // L'image peut échouer avant l'hydratation, auquel cas onError n'est jamais déclenché.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setHasImage(false);
  }, []);

  return (
    <div className={`brand-logo${large ? " brand-logo-lg" : ""}`} style={style}>
      <span className="brand-wordmark">{operator.name}</span>
      {hasImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={`/img/logos/${operator.slug}.svg`}
          alt={`Logo ${operator.name}`}
          onError={() => setHasImage(false)}
        />
      )}
    </div>
  );
}
