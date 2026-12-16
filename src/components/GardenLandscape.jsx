import React from 'react';

export default function GardenLandscape({ className = 'w-full h-auto', variant = 'hero' }) {
  const isCta = variant === 'cta';
  return (
    <svg
      viewBox="0 0 1200 220"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 130 Q260 55 540 120 T1020 95 Q1120 88 1200 115 V220 H0 Z"
        fill={isCta ? '#DCECC3' : '#EAF4DA'}
      />
      <path
        d="M0 165 Q320 110 640 165 T1200 145 V220 H0 Z"
        fill={isCta ? '#C4DEA0' : '#DCECC3'}
      />
      {/* Gentle dotted discovery path */}
      <path
        d="M80 185 Q340 140 600 175 T1120 155"
        fill="none"
        stroke="#426B50"
        strokeWidth="3"
        strokeDasharray="6 10"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}
