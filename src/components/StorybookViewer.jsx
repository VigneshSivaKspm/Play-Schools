import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { STORYBOOK_TITLE, STORYBOOK_PAGES } from '../data/storybookPages';

function StorybookPageIllustration({ type }) {
  return (
    <svg viewBox="0 0 360 280" className="w-full max-w-[360px] h-auto mx-auto rounded-3xl border-2 border-[#E5DBCC]" role="img" aria-label={`Storybook illustration: ${type}`}>
      <rect width="360" height="280" fill="#FFFEFA" />
      <path d="M0 205 Q180 175 360 205 V280 H0 Z" fill="#C9A882" opacity="0.45" />
      {type === 'seed-discovery' && (
        <>
          <circle cx="290" cy="60" r="30" fill="#FFE397" />
          <path d="M90 200 C70 155 120 135 140 185 Z" fill="#426B50" />
          <path d="M235 200 C215 160 275 145 270 198 Z" fill="#DCECC3" />
          <ellipse cx="180" cy="202" rx="22" ry="13" fill="#A64F2B" />
          <circle cx="180" cy="199" r="4" fill="#FFE397" />
        </>
      )}
      {type === 'planting-soil' && (
        <>
          <path d="M0 195 Q180 160 360 195 V280 H0 Z" fill="#A87E53" opacity="0.35" />
          <circle cx="180" cy="185" r="28" fill="#FDE8DA" stroke="#A64F2B" strokeWidth="2.5" strokeDasharray="5 5" />
          <ellipse cx="180" cy="190" rx="16" ry="10" fill="#826018" />
          <path d="M95 145 C120 135 145 145 160 165" fill="none" stroke="#B87A52" strokeWidth="14" strokeLinecap="round" />
          <path d="M265 145 C240 135 215 145 200 165" fill="none" stroke="#E4AF86" strokeWidth="11" strokeLinecap="round" />
        </>
      )}
      {type === 'sun-and-watering' && (
        <>
          <circle cx="85" cy="65" r="34" fill="#FFE397" />
          <g transform="translate(215,95)">
            <rect x="0" y="0" width="52" height="38" rx="8" fill="#426B50" />
            <path d="M0 14 L-32 34 L-26 42 L0 26 Z" fill="#426B50" />
            <path d="M52 8 C68 8 68 30 52 30" fill="none" stroke="#426B50" strokeWidth="6" />
          </g>
          <circle cx="170" cy="155" r="4" fill="#356781" />
          <circle cx="182" cy="172" r="4" fill="#356781" />
          <circle cx="164" cy="182" r="4" fill="#356781" />
          <ellipse cx="178" cy="208" rx="16" ry="9" fill="#826018" />
        </>
      )}
      {type === 'sprout-appears' && (
        <>
          <circle cx="285" cy="62" r="32" fill="#FFE397" />
          <path d="M180 205 V118" stroke="#426B50" strokeWidth="7" strokeLinecap="round" />
          <path d="M180 138 C140 120 130 88 158 84 C176 94 180 120 180 138 Z" fill="#426B50" />
          <path d="M180 130 C220 112 230 80 202 76 C184 86 180 112 180 130 Z" fill="#6FA37E" />
          <circle cx="120" cy="95" r="6" fill="#F5B28A" />
          <circle cx="240" cy="95" r="6" fill="#DDD7F4" />
        </>
      )}
    </svg>
  );
}

export default function StorybookViewer() {
  const [pageIndex, setPageIndex] = useState(0);
  const page = STORYBOOK_PAGES[pageIndex];

  return (
    <div className="rounded-[34px] bg-[#FFFEFA] border-2 border-[#C9BFE9] shadow-lg p-6 sm:p-9">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E5DBCC]">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#ECE8FA] text-[#66548E]">
            <BookOpen className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#66548E] m-0">
              Original Mini Storybook
            </p>
            <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#294A37] m-0">
              {STORYBOOK_TITLE}
            </h3>
          </div>
        </div>

        <span className="px-3.5 py-1.5 rounded-full bg-[#ECE8FA] text-[#66548E] text-xs font-extrabold">
          Page {page.pageNumber} of 0{STORYBOOK_PAGES.length}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-7 items-center py-6">
        <div className="md:col-span-6">
          <div className="rounded-3xl p-4" style={{ backgroundColor: page.bgColor }}>
            <StorybookPageIllustration type={page.illustrationType} />
          </div>
        </div>

        <div className="md:col-span-6 space-y-4">
          <span className="font-handwritten text-xl text-[#66548E]">
            Page {page.pageNumber} — {page.heading}
          </span>
          <p className="font-heading font-bold text-2xl sm:text-3xl text-[#294A37] leading-snug m-0">
            “{page.text}”
          </p>
          <p className="text-base text-[#6F625A] leading-relaxed m-0">
            {page.subtext}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E5DBCC]">
        <div className="flex items-center gap-2">
          {STORYBOOK_PAGES.map((p, idx) => (
            <button
              key={p.pageId}
              type="button"
              onClick={() => setPageIndex(idx)}
              aria-label={`Go to Page ${p.pageNumber}: ${p.heading}`}
              aria-current={pageIndex === idx ? 'page' : undefined}
              className={`h-3 rounded-full transition-all cursor-pointer ${
                pageIndex === idx ? 'w-8 bg-[#66548E]' : 'w-3 bg-[#DDD7F4] hover:bg-[#C9BFE9]'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPageIndex((p) => Math.max(0, p - 1))}
            disabled={pageIndex === 0}
            className="btn-leo-secondary !min-h-[44px] !px-4 text-sm disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>
          <button
            type="button"
            onClick={() => setPageIndex((p) => Math.min(STORYBOOK_PAGES.length - 1, p + 1))}
            disabled={pageIndex === STORYBOOK_PAGES.length - 1}
            className="btn-leo-primary !min-h-[44px] !px-4 text-sm disabled:opacity-40"
          >
            <span>Next Page</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
