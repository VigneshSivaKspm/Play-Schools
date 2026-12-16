import React, { useState } from 'react';
import { DISCOVERY_SHAPES } from '../data/shapes';

function ShapeVisual({ id, color, stroke }) {
  return (
    <svg viewBox="0 0 180 180" className="w-44 h-44 mx-auto" role="img" aria-label={`${id} illustration`}>
      <circle cx="90" cy="90" r="80" fill="#FFFEFA" stroke="#E5DBCC" strokeWidth="3" />
      {id === 'circle' && <circle cx="90" cy="90" r="46" fill={color} stroke={stroke} strokeWidth="4" />}
      {id === 'square' && <rect x="46" y="46" width="88" height="88" rx="12" fill={color} stroke={stroke} strokeWidth="4" />}
      {id === 'triangle' && <polygon points="90,38 142,132 38,132" fill={color} stroke={stroke} strokeWidth="4" strokeLinejoin="round" />}
      {id === 'rectangle' && <rect x="34" y="56" width="112" height="68" rx="10" fill={color} stroke={stroke} strokeWidth="4" />}
      {id === 'oval' && <ellipse cx="90" cy="90" rx="56" ry="38" fill={color} stroke={stroke} strokeWidth="4" />}
      {id === 'star' && (
        <polygon
          points="90,34 106,68 144,73 116,99 123,136 90,118 57,136 64,99 36,73 74,68"
          fill={color}
          stroke={stroke}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

export default function ShapeExplorer() {
  const [selectedId, setSelectedId] = useState(DISCOVERY_SHAPES[0].id);
  const current = DISCOVERY_SHAPES.find((s) => s.id === selectedId) || DISCOVERY_SHAPES[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2.5">
        {DISCOVERY_SHAPES.map((shape) => {
          const isSelected = shape.id === selectedId;
          return (
            <button
              key={shape.id}
              type="button"
              onClick={() => setSelectedId(shape.id)}
              aria-pressed={isSelected}
              className={`px-4 py-2.5 rounded-full border-2 font-bold text-sm transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#294A37] text-[#FFF9EF] border-[#294A37]'
                  : 'bg-[#FFFEFA] text-[#294A37] border-[#E5DBCC] hover:bg-[#EAF4DA]'
              }`}
            >
              {shape.name}
            </button>
          );
        })}
      </div>

      <div
        className="rounded-3xl p-6 sm:p-8 border-2 border-[#E5DBCC] grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
        style={{ backgroundColor: current.color + '55' }}
      >
        <div className="md:col-span-5">
          <ShapeVisual id={current.id} color={current.color} stroke={current.textColor} />
        </div>
        <div className="md:col-span-7 space-y-3">
          <span
            className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold bg-[#FFFEFA]"
            style={{ color: current.textColor }}
          >
            Shape Exploration
          </span>
          <h4 className="font-heading font-bold text-2xl sm:text-3xl text-[#294A37] m-0">
            {current.name}
          </h4>
          <p className="text-[15px] text-[#483A33] m-0">{current.description}</p>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#426B50] pt-1 m-0">
            Familiar Everyday Examples
          </p>
          <div className="flex flex-wrap gap-2">
            {current.examples.map((ex) => (
              <span
                key={ex}
                className="px-3.5 py-1.5 rounded-full bg-[#FFFEFA] border border-[#E5DBCC] text-sm font-bold text-[#294A37]"
              >
                {ex}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
