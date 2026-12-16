import React from 'react';

export default function CurvedSectionDivider({
  fill = '#F8F1E4',
  bg = 'transparent',
  variant = 'wave',
  flip = false,
}) {
  return (
    <div
      className="garden-divider-top select-none"
      style={{
        backgroundColor: bg,
        transform: flip ? 'scaleY(-1)' : undefined,
      }}
      aria-hidden="true"
    >
      {variant === 'scallop' ? (
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none">
          <path
            d="M0 32 Q60 0 120 32 T240 32 T360 32 T480 32 T600 32 T720 32 T840 32 T960 32 T1080 32 T1200 32 T1320 32 T1440 32 V64 H0 Z"
            fill={fill}
          />
        </svg>
      ) : (
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none">
          <path
            d="M0 44 C320 0 580 72 960 28 C1180 4 1340 24 1440 42 V72 H0 Z"
            fill={fill}
          />
        </svg>
      )}
    </div>
  );
}
