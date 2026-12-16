import React from 'react';

export default function DecorativeCloud({ className = 'w-28 h-16', fill = '#FFFEFA' }) {
  return (
    <svg
      viewBox="0 0 140 72"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M22 58 H116 C127 58 134 50 134 41 C134 32 126 25 116 26 C113 13 100 6 87 9 C81 2 66 1 57 8 C46 5 33 12 30 23 C19 23 10 31 10 41 C10 51 15 58 22 58 Z"
        fill={fill}
        stroke="#E5DBCC"
        strokeWidth="2.5"
      />
    </svg>
  );
}
