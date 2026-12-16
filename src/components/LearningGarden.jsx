import React from 'react';
import {
  BookOpen,
  Blocks,
  Palette,
  Footprints,
  Heart,
  Sprout,
  Hand,
  Sparkles,
} from 'lucide-react';
import IllustratedFlower from './IllustratedFlower';

const ZONE_POSITIONS = [
  { x: 115, y: 105 },
  { x: 285, y: 78 },
  { x: 470, y: 105 },
  { x: 635, y: 85 },
  { x: 145, y: 245 },
  { x: 325, y: 215 },
  { x: 500, y: 245 },
  { x: 660, y: 220 },
];

export const DOMAIN_ICON_MAP = {
  book: BookOpen,
  blocks: Blocks,
  palette: Palette,
  movement: Footprints,
  hearts: Heart,
  sprout: Sprout,
  sensory: Hand,
  basket: Sparkles,
};

export default function LearningGarden({ domains, activeId, onSelect }) {
  return (
    <div className="rounded-[32px] bg-[#EAF4DA] border-2 border-[#C6DDB0] p-4 sm:p-6 shadow-sm overflow-hidden">
      <svg
        viewBox="0 0 770 330"
        className="w-full h-auto block"
        role="img"
        aria-label="The Little Learning Garden map with eight selectable discovery zones"
      >
        {/* Soft rolling lawn & sunshine */}
        <circle cx="60" cy="48" r="28" fill="#FFE397" opacity="0.8" />
        <path
          d="M0 165 Q200 115 390 165 T770 155 V330 H0 Z"
          fill="#DCECC3"
        />
        {/* Winding garden pathway */}
        <path
          d="M95 110 C200 60 240 245 325 215 C415 185 415 95 480 105 C565 118 530 250 660 220"
          fill="none"
          stroke="#FFF9EF"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M95 110 C200 60 240 245 325 215 C415 185 415 95 480 105 C565 118 530 250 660 220"
          fill="none"
          stroke="#426B50"
          strokeWidth="2.5"
          strokeDasharray="6 8"
          strokeLinecap="round"
          opacity="0.45"
        />

        {/* Eight Discovery Zones */}
        {domains.map((domain, index) => {
          const pos = ZONE_POSITIONS[index];
          const isActive = activeId === domain.id;

          return (
            <g
              key={domain.id}
              transform={`translate(${pos.x},${pos.y})`}
              onClick={() => onSelect(domain.id)}
              role="button"
              tabIndex={0}
              aria-label={`Select ${domain.title}`}
              aria-pressed={isActive}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(domain.id);
                }
              }}
              className="cursor-pointer"
            >
              <circle
                cx="0"
                cy="0"
                r={isActive ? 54 : 47}
                fill={domain.bgColor}
                stroke={isActive ? '#294A37' : '#FFFEFA'}
                strokeWidth={isActive ? 4 : 3}
              />
              <text
                x="0"
                y="-10"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="800"
                fill={domain.textColor}
              >
                {domain.number}
              </text>
              <text
                x="0"
                y="8"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="800"
                fill="#294A37"
              >
                {domain.title.split(' ').slice(0, 2).join(' ')}
              </text>
              <text
                x="0"
                y="22"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="700"
                fill="#483A33"
              >
                {domain.title.split(' ').slice(2).join(' ')}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Accessible text-based buttons */}
      <div className="mt-4 pt-4 border-t border-[#C6DDB0] flex flex-wrap items-center justify-center gap-2">
        {domains.map((domain) => {
          const isActive = activeId === domain.id;
          return (
            <button
              key={domain.id}
              type="button"
              onClick={() => onSelect(domain.id)}
              aria-pressed={isActive}
              className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#294A37] text-[#FFF9EF] border-[#294A37]'
                  : 'bg-[#FFFEFA] text-[#294A37] border-[#C6DDB0] hover:bg-[#FFF9EF]'
              }`}
            >
              {domain.number}: {domain.title}
            </button>
          );
        })}
      </div>

      <div className="hidden sm:flex items-center justify-between px-2 pt-3 text-xs font-semibold text-[#426B50]">
        <span className="inline-flex items-center gap-1.5">
          <IllustratedFlower className="w-5 h-5" petalColor="#F5B28A" centerColor="#FFE397" />
          Select any garden zone above or below to explore illustrative learning activities
        </span>
        <span>Illustrative learning domains</span>
      </div>
    </div>
  );
}
