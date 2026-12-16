import React from 'react';

const ZONES = [
  { id: 'reading-corner', x: 24, y: 24, w: 190, h: 135, fill: '#ECE8FA', stroke: '#66548E', label: 'Reading Corner' },
  { id: 'learning-classroom', x: 230, y: 24, w: 230, h: 135, fill: '#E8F4FB', stroke: '#356781', label: 'Learning Classroom' },
  { id: 'art-studio', x: 476, y: 24, w: 200, h: 135, fill: '#FDE8DA', stroke: '#A64F2B', label: 'Art Studio' },
  { id: 'quiet-space', x: 24, y: 175, w: 175, h: 145, fill: '#FAE3E7', stroke: '#984B60', label: 'Quiet Space' },
  { id: 'play-area', x: 215, y: 175, w: 245, h: 145, fill: '#FFF3CC', stroke: '#826018', label: 'Play Area' },
  { id: 'garden', x: 476, y: 175, w: 200, h: 145, fill: '#EAF4DA', stroke: '#294A37', label: 'Garden' },
];

export default function ConceptualFloorPlan({ locations, activeId, onSelect }) {
  return (
    <div className="rounded-[32px] bg-[#FFFEFA] border-2 border-[#E5DBCC] p-4 sm:p-6 shadow-sm space-y-4">
      <svg
        viewBox="0 0 700 344"
        className="w-full h-auto block"
        role="img"
        aria-label="Conceptual bird's-eye preschool floor plan with six selectable spaces"
      >
        <rect x="6" y="6" width="688" height="332" rx="24" fill="#FFF9EF" stroke="#E5DBCC" strokeWidth="3" />
        {ZONES.map((z) => {
          const isSelected = activeId === z.id;
          return (
            <g
              key={z.id}
              onClick={() => onSelect(z.id)}
              role="button"
              tabIndex={0}
              aria-label={`Select ${z.label} on conceptual floor plan`}
              aria-pressed={isSelected}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(z.id);
                }
              }}
              className="cursor-pointer"
            >
              <rect
                x={z.x}
                y={z.y}
                width={z.w}
                height={z.h}
                rx="20"
                fill={z.fill}
                stroke={isSelected ? '#294A37' : z.stroke}
                strokeWidth={isSelected ? 4.5 : 2}
              />
              <text
                x={z.x + z.w / 2}
                y={z.y + z.h / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="16"
                fontWeight="800"
                fill="#294A37"
                fontFamily="'Baloo 2', sans-serif"
              >
                {z.label}
              </text>
              {isSelected && (
                <text
                  x={z.x + z.w / 2}
                  y={z.y + z.h / 2 + 22}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="800"
                  fill={z.stroke}
                >
                  Selected Space
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Accessible text buttons outside illustration */}
      <div className="flex flex-wrap gap-2 justify-center pt-1">
        {locations.map((loc) => {
          const isSelected = activeId === loc.id;
          return (
            <button
              key={loc.id}
              type="button"
              onClick={() => onSelect(loc.id)}
              aria-pressed={isSelected}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#294A37] text-[#FFF9EF] border-[#294A37]'
                  : 'bg-[#FFF9EF] text-[#294A37] border-[#E5DBCC] hover:bg-[#EAF4DA]'
              }`}
            >
              {loc.shortLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
}
