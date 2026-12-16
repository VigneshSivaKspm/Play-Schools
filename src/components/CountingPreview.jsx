import React, { useState } from 'react';
import { COUNTING_EXAMPLES } from '../data/countingExamples';

function CountingMotif({ type, color, textColor }) {
  return (
    <svg viewBox="0 0 64 64" className="w-14 h-14 sm:w-16 sm:h-16" aria-hidden="true">
      {type === 'sun' && (
        <g>
          <circle cx="32" cy="32" r="18" fill={color} stroke={textColor} strokeWidth="2.5" />
          <circle cx="32" cy="32" r="24" fill="none" stroke={textColor} strokeWidth="2" strokeDasharray="4 5" />
        </g>
      )}
      {type === 'butterfly' && (
        <g>
          <ellipse cx="22" cy="26" rx="12" ry="10" fill={color} stroke={textColor} strokeWidth="2" />
          <ellipse cx="42" cy="26" rx="12" ry="10" fill={color} stroke={textColor} strokeWidth="2" />
          <ellipse cx="24" cy="40" rx="9" ry="8" fill={color} stroke={textColor} strokeWidth="2" />
          <ellipse cx="40" cy="40" rx="9" ry="8" fill={color} stroke={textColor} strokeWidth="2" />
          <rect x="30" y="18" width="4" height="28" rx="2" fill={textColor} />
        </g>
      )}
      {type === 'block' && (
        <rect x="12" y="12" width="40" height="40" rx="9" fill={color} stroke={textColor} strokeWidth="3" />
      )}
      {type === 'leaf' && (
        <path
          d="M14 48 C14 22 34 12 52 14 C50 34 38 50 14 48 Z"
          fill={color}
          stroke={textColor}
          strokeWidth="2.5"
        />
      )}
      {type === 'star' && (
        <polygon
          points="32,8 39,24 56,26 43,38 46,54 32,46 18,54 21,38 8,26 25,24"
          fill={color}
          stroke={textColor}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export default function CountingPreview() {
  const [selectedCount, setSelectedCount] = useState(3);
  const current = COUNTING_EXAMPLES.find((c) => c.count === selectedCount) || COUNTING_EXAMPLES[2];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2.5">
        {COUNTING_EXAMPLES.map((item) => {
          const isSelected = item.count === selectedCount;
          return (
            <button
              key={item.count}
              type="button"
              onClick={() => setSelectedCount(item.count)}
              aria-pressed={isSelected}
              className={`min-w-[54px] min-h-[46px] px-4 py-2 rounded-full border-2 font-heading font-bold text-lg transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#294A37] text-[#FFF9EF] border-[#294A37]'
                  : 'bg-[#FFFEFA] text-[#294A37] border-[#E5DBCC] hover:bg-[#FFF3CC]'
              }`}
            >
              {item.count} — {item.word}
            </button>
          );
        })}
      </div>

      <div
        className="rounded-3xl p-6 sm:p-8 border-2 border-[#E5DBCC] text-center space-y-5"
        style={{ backgroundColor: current.color + '4A' }}
      >
        <div className="flex flex-wrap items-center justify-center gap-4 min-h-[96px]">
          {Array.from({ length: current.count }).map((_, i) => (
            <div
              key={i}
              className="rounded-2xl bg-[#FFFEFA] border border-[#E5DBCC] p-3 shadow-xs"
            >
              <CountingMotif
                type={current.itemType}
                color={current.color}
                textColor={current.textColor}
              />
            </div>
          ))}
        </div>

        <div className="space-y-1">
          <h4 className="font-heading font-bold text-2xl sm:text-3xl text-[#294A37] m-0">
            {current.count} {current.itemLabel}
          </h4>
          <p className="text-[15px] text-[#483A33] max-w-lg mx-auto m-0">
            {current.caption}
          </p>
        </div>
      </div>
    </div>
  );
}
