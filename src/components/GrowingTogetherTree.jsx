import React, { useState } from 'react';
import { SCHOOL_DIFFERENTIATORS } from '../data/schoolDifferentiators';

const BRANCH_COORDS = [
  { x: 185, y: 45 },
  { x: 100, y: 78 },
  { x: 270, y: 78 },
  { x: 65, y: 145 },
  { x: 155, y: 122 },
  { x: 225, y: 122 },
  { x: 305, y: 145 },
  { x: 95, y: 205 },
  { x: 185, y: 180 },
  { x: 275, y: 205 },
];

export default function GrowingTogetherTree() {
  const [activeId, setActiveId] = useState(SCHOOL_DIFFERENTIATORS[0].id);
  const current =
    SCHOOL_DIFFERENTIATORS.find((d) => d.id === activeId) || SCHOOL_DIFFERENTIATORS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Tree SVG Illustration */}
      <div className="lg:col-span-6 rounded-[34px] bg-[#EAF4DA] border-2 border-[#C6DDB0] p-5 sm:p-7">
        <svg
          viewBox="0 0 370 330"
          className="w-full h-auto mx-auto"
          role="img"
          aria-label="The Growing Together Tree with ten selectable educational branches"
        >
          {/* Trunk & Roots */}
          <path
            d="M162 308 C166 250 164 210 155 180 L125 145 M185 308 L185 160 M208 308 C204 250 206 210 215 180 L245 145"
            fill="none"
            stroke="#826018"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <ellipse cx="185" cy="312" rx="95" ry="12" fill="#BBD89B" />

          {/* Canopy backdrop */}
          <circle cx="185" cy="130" r="118" fill="#DCECC3" opacity="0.6" />

          {/* Ten Branch Leaves */}
          {SCHOOL_DIFFERENTIATORS.map((item, idx) => {
            const pos = BRANCH_COORDS[idx];
            const isSelected = item.id === activeId;
            return (
              <g
                key={item.id}
                transform={`translate(${pos.x},${pos.y})`}
                onClick={() => setActiveId(item.id)}
                role="button"
                tabIndex={0}
                aria-label={`${item.number}: ${item.title}`}
                aria-pressed={isSelected}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(item.id);
                  }
                }}
                className="cursor-pointer"
              >
                <circle
                  cx="0"
                  cy="0"
                  r={isSelected ? 27 : 22}
                  fill={isSelected ? '#294A37' : '#FFFEFA'}
                  stroke="#426B50"
                  strokeWidth={isSelected ? 3.5 : 2}
                />
                <text
                  x="0"
                  y="4"
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="800"
                  fill={isSelected ? '#FFF9EF' : '#294A37'}
                >
                  {item.number}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="text-center font-handwritten text-xl text-[#294A37] mt-2 mb-0">
          The Growing Together Tree — Select any branch
        </p>
      </div>

      {/* Selected Principle + Accessible Full List */}
      <div className="lg:col-span-6 space-y-5">
        <div
          className="rounded-[28px] p-6 border-2 border-[#E5DBCC] shadow-sm"
          style={{ backgroundColor: current.bg }}
        >
          <span
            className="inline-block px-3 py-1 rounded-full bg-[#FFFEFA] text-xs font-extrabold mb-2"
            style={{ color: current.accent }}
          >
            Branch {current.number}
          </span>
          <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#294A37] mb-2">
            {current.title}
          </h3>
          <p className="text-base text-[#483A33] leading-relaxed m-0">
            {current.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {SCHOOL_DIFFERENTIATORS.map((item) => {
            const isSelected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                aria-pressed={isSelected}
                className={`text-left px-3.5 py-2.5 rounded-2xl border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#294A37] text-[#FFF9EF] border-[#294A37]'
                    : 'bg-[#FFFEFA] text-[#294A37] border-[#E5DBCC] hover:bg-[#EAF4DA]'
                }`}
              >
                <span className="opacity-75 mr-1.5">{item.number}.</span>
                {item.title}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
