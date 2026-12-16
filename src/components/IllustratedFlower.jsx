import React from 'react';

export default function IllustratedFlower({
  className = 'w-12 h-12',
  petalColor = '#F5B28A',
  centerColor = '#FFE397',
  stemColor = '#426B50',
  withStem = false,
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {withStem && (
        <path
          d="M40 42 C40 56 38 66 40 78 M40 60 C31 54 25 56 24 62 C30 65 36 63 40 60 Z"
          fill={stemColor}
          stroke={stemColor}
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}
      <g transform="translate(40,34)">
        <circle cx="0" cy="-14" r="10" fill={petalColor} />
        <circle cx="13.5" cy="-4.5" r="10" fill={petalColor} />
        <circle cx="8.5" cy="11.5" r="10" fill={petalColor} />
        <circle cx="-8.5" cy="11.5" r="10" fill={petalColor} />
        <circle cx="-13.5" cy="-4.5" r="10" fill={petalColor} />
        <circle cx="0" cy="0" r="8.5" fill={centerColor} />
      </g>
    </svg>
  );
}
