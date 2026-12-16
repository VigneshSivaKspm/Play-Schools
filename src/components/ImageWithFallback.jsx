import React, { useState } from 'react';

export default function ImageWithFallback({
  src,
  alt,
  className = '',
  eager = false,
  fallbackBg = '#F8F1E4',
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center p-6 text-center text-sm font-semibold text-[#6F625A] ${className}`}
        style={{ backgroundColor: fallbackBg }}
        role="img"
        aria-label={alt || 'Illustrative early learning visual'}
      >
        <span>{alt || 'LEO Play School — Illustrative Scene'}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
