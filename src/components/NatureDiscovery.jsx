import React, { useState } from 'react';
import { NATURE_DISCOVERY_CARDS } from '../data/activityPreviews';

function NatureIllustration({ type, accent }) {
  return (
    <svg viewBox="0 0 180 150" className="w-44 h-36 mx-auto" role="img" aria-label={`${type} nature illustration`}>
      <rect x="10" y="10" width="160" height="130" rx="24" fill="#FFFEFA" stroke="#E5DBCC" strokeWidth="3" />
      {type === 'sunflower' && (
        <g transform="translate(90,72)">
          <path d="M0 14 V52" stroke="#426B50" strokeWidth="6" strokeLinecap="round" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-24"
              rx="8"
              ry="16"
              fill={accent}
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="16" fill="#6F625A" />
        </g>
      )}
      {type === 'butterfly' && (
        <g transform="translate(90,74)">
          <ellipse cx="-24" cy="-12" rx="22" ry="16" fill={accent} />
          <ellipse cx="24" cy="-12" rx="22" ry="16" fill={accent} />
          <ellipse cx="-18" cy="14" rx="16" ry="13" fill="#FFE397" />
          <ellipse cx="18" cy="14" rx="16" ry="13" fill="#FFE397" />
          <rect x="-4" y="-22" width="8" height="46" rx="4" fill="#483A33" />
        </g>
      )}
      {type === 'bird' && (
        <g transform="translate(90,82)">
          <ellipse cx="0" cy="0" rx="34" ry="24" fill={accent} stroke="#356781" strokeWidth="2.5" />
          <circle cx="24" cy="-16" r="16" fill={accent} stroke="#356781" strokeWidth="2.5" />
          <polygon points="38,-18 50,-14 38,-10" fill="#F5B28A" />
          <circle cx="28" cy="-18" r="2.5" fill="#294A37" />
        </g>
      )}
      {type === 'leaf' && (
        <g transform="translate(90,76)">
          <path
            d="M-38 24 C-38 -24 12 -40 42 -34 C38 8 14 36 -38 24 Z"
            fill={accent}
            stroke="#426B50"
            strokeWidth="3"
          />
          <path d="M-36 22 L28 -22" stroke="#426B50" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

export default function NatureDiscovery() {
  const [activeId, setActiveId] = useState(NATURE_DISCOVERY_CARDS[0].id);
  const current = NATURE_DISCOVERY_CARDS.find((c) => c.id === activeId) || NATURE_DISCOVERY_CARDS[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2.5">
        {NATURE_DISCOVERY_CARDS.map((card) => {
          const isSelected = card.id === activeId;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setActiveId(card.id)}
              aria-pressed={isSelected}
              className={`px-4 py-2.5 rounded-full border-2 font-bold text-sm transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#294A37] text-[#FFF9EF] border-[#294A37]'
                  : 'bg-[#FFFEFA] text-[#294A37] border-[#E5DBCC] hover:bg-[#EAF4DA]'
              }`}
            >
              {card.title}
            </button>
          );
        })}
      </div>

      <div
        className="rounded-3xl p-6 sm:p-8 border-2 border-[#E5DBCC] grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
        style={{ backgroundColor: current.accent + '55' }}
      >
        <div className="md:col-span-5">
          <NatureIllustration type={current.type} accent={current.accent} />
        </div>
        <div className="md:col-span-7 space-y-2.5">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-[#FFFEFA]"
            style={{ color: current.textColor }}
          >
            {current.category}
          </span>
          <h4 className="font-heading font-bold text-2xl sm:text-3xl text-[#294A37] m-0">
            {current.title}
          </h4>
          <p className="text-[15px] sm:text-base text-[#483A33] leading-relaxed m-0">
            {current.description}
          </p>
        </div>
      </div>
    </div>
  );
}
