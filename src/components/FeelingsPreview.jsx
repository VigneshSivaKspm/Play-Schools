import React, { useState } from 'react';
import { FEELINGS_EXAMPLES } from '../data/feelings';

function FeelingFace({ id, accent }) {
  const mouth =
    id === 'happy' || id === 'excited'
      ? 'M-16 8 Q0 24 16 8'
      : id === 'sad'
      ? 'M-14 18 Q0 6 14 18'
      : id === 'worried'
      ? 'M-14 14 Q-6 8 0 14 T14 14'
      : id === 'frustrated'
      ? 'M-14 14 H14'
      : 'M-12 10 Q0 16 12 10';

  return (
    <svg viewBox="0 0 140 140" className="w-32 h-32 sm:w-36 sm:h-36 mx-auto" role="img" aria-label={`${id} expression illustration`}>
      <circle cx="70" cy="70" r="56" fill="#FFFEFA" stroke={accent} strokeWidth="4" />
      <g transform="translate(70,70)">
        <circle cx="-18" cy="-10" r="4.5" fill="#294A37" />
        <circle cx="18" cy="-10" r="4.5" fill="#294A37" />
        <circle cx="-26" cy="4" r="6" fill="#F5B28A" opacity="0.45" />
        <circle cx="26" cy="4" r="6" fill="#F5B28A" opacity="0.45" />
        <path d={mouth} fill="none" stroke="#294A37" strokeWidth="4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export default function FeelingsPreview() {
  const [selectedId, setSelectedId] = useState(FEELINGS_EXAMPLES[0].id);
  const current = FEELINGS_EXAMPLES.find((f) => f.id === selectedId) || FEELINGS_EXAMPLES[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2.5">
        {FEELINGS_EXAMPLES.map((item) => {
          const isSelected = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              aria-pressed={isSelected}
              className={`px-4 py-2.5 rounded-full border-2 font-bold text-sm transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#294A37] text-[#FFF9EF] border-[#294A37]'
                  : 'bg-[#FFFEFA] text-[#294A37] border-[#E5DBCC] hover:bg-[#FAE3E7]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div
        className="rounded-3xl p-6 sm:p-8 border-2 border-[#E5DBCC] grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
        style={{ backgroundColor: current.bg }}
      >
        <div className="md:col-span-4">
          <FeelingFace id={current.id} accent={current.accent} />
        </div>
        <div className="md:col-span-8 space-y-2.5">
          <span
            className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold bg-[#FFFEFA]"
            style={{ color: current.accent }}
          >
            Feelings &amp; Expressions
          </span>
          <h4 className="font-heading font-bold text-2xl sm:text-3xl text-[#294A37] m-0">
            Feeling {current.label}
          </h4>
          <p className="text-[15px] text-[#483A33] leading-relaxed m-0">
            {current.description}
          </p>
          <p className="text-sm font-bold text-[#294A37] bg-[#FFFEFA]/80 rounded-xl px-4 py-2.5 border border-[#E5DBCC] m-0">
            {current.gentleNote}
          </p>
        </div>
      </div>
    </div>
  );
}
