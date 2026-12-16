import React, { useState } from 'react';
import { DISCOVERY_COLOURS } from '../data/colours';

export default function ColourDiscovery() {
  const [selectedId, setSelectedId] = useState(DISCOVERY_COLOURS[0].id);
  const current = DISCOVERY_COLOURS.find((c) => c.id === selectedId) || DISCOVERY_COLOURS[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2.5">
        {DISCOVERY_COLOURS.map((colour) => {
          const isSelected = colour.id === selectedId;
          return (
            <button
              key={colour.id}
              type="button"
              onClick={() => setSelectedId(colour.id)}
              aria-pressed={isSelected}
              className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border-2 font-bold text-sm transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#294A37] bg-[#FFFEFA] shadow-sm scale-[1.02]'
                  : 'border-[#E5DBCC] bg-[#FFFEFA]/80 hover:bg-[#FFFEFA]'
              }`}
            >
              <span
                className="w-5 h-5 rounded-full border border-[#483A33]/20 shrink-0"
                style={{ backgroundColor: colour.hex }}
                aria-hidden="true"
              />
              <span className="text-[#294A37]">{colour.name}</span>
            </button>
          );
        })}
      </div>

      <div
        className="rounded-3xl p-6 sm:p-8 border-2 border-[#E5DBCC] grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
        style={{ backgroundColor: current.hex + '45' }}
      >
        <div className="md:col-span-5 flex items-center justify-center">
          <svg viewBox="0 0 220 180" className="w-52 h-auto" role="img" aria-label={`Illustrated objects in ${current.name}`}>
            <circle cx="110" cy="90" r="74" fill="#FFFEFA" stroke="#E5DBCC" strokeWidth="3" />
            <circle cx="80" cy="78" r="24" fill={current.hex} />
            <rect x="112" y="56" width="42" height="42" rx="10" fill={current.hex} stroke={current.textHex} strokeWidth="2.5" />
            <polygon points="110,104 136,142 84,142" fill={current.hex} stroke={current.textHex} strokeWidth="2.5" />
          </svg>
        </div>
        <div className="md:col-span-7 space-y-3">
          <span
            className="inline-block px-3.5 py-1 rounded-full text-xs font-extrabold bg-[#FFFEFA]"
            style={{ color: current.textHex }}
          >
            Colour Discovery
          </span>
          <h4 className="font-heading font-bold text-2xl sm:text-3xl text-[#294A37] m-0">
            {current.name}
          </h4>
          <p className="text-[15px] text-[#483A33] m-0">{current.description}</p>
          <div className="flex flex-wrap gap-2 pt-1">
            {current.objects.map((obj) => (
              <span
                key={obj}
                className="px-3.5 py-1.5 rounded-full bg-[#FFFEFA] border border-[#E5DBCC] text-sm font-bold text-[#294A37]"
              >
                {obj}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
