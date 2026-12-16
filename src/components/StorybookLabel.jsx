import React from 'react';

export default function StorybookLabel({ children, bg = '#FFE397', text = '#826018', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs sm:text-[13px] font-extrabold tracking-wide ${className}`}
      style={{ backgroundColor: bg, color: text }}
    >
      {children}
    </span>
  );
}
