import React from 'react';
import { Info } from 'lucide-react';

export default function DemoNotice({ children, dark = false, className = '' }) {
  return (
    <div
      role="note"
      className={`rounded-2xl px-4 py-3 text-[13px] sm:text-sm leading-relaxed flex items-start gap-2.5 border ${
        dark
          ? 'bg-[#1F3A2A] border-[#426B50] text-[#E3EFE7]'
          : 'bg-[#FFFEFA] border-[#E5DBCC] text-[#6F625A]'
      } ${className}`}
    >
      <Info
        className={`w-4 h-4 shrink-0 mt-0.5 ${dark ? 'text-[#DCECC3]' : 'text-[#426B50]'}`}
        strokeWidth={2}
        aria-hidden="true"
      />
      <span>{children}</span>
    </div>
  );
}
