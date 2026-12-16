import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { PARENT_PERSPECTIVES } from '../data/parentPerspectives';

export default function ParentPerspectiveCarousel() {
  const [index, setIndex] = useState(0);
  const current = PARENT_PERSPECTIVES[index];

  const handlePrev = () =>
    setIndex((i) => (i - 1 + PARENT_PERSPECTIVES.length) % PARENT_PERSPECTIVES.length);
  const handleNext = () =>
    setIndex((i) => (i + 1) % PARENT_PERSPECTIVES.length);

  return (
    <div className="space-y-6">
      <div
        className="rounded-[34px] border-2 border-[#E5DBCC] p-7 sm:p-10 shadow-sm transition-colors duration-300"
        style={{ backgroundColor: current.bg }}
      >
        <div className="flex items-center justify-between gap-3 mb-5">
          <span
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFFEFA] text-xs font-extrabold"
            style={{ color: current.accent }}
          >
            <Heart className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
            {current.context} — Fictional Perspective
          </span>
          <span className="text-xs font-extrabold text-[#6F625A]">
            {index + 1} / {PARENT_PERSPECTIVES.length}
          </span>
        </div>

        <blockquote className="m-0 font-heading font-bold text-2xl sm:text-3xl lg:text-4xl text-[#294A37] leading-snug">
          “{current.quote}”
        </blockquote>

        <div className="mt-6 pt-5 border-t border-[#E5DBCC] flex flex-wrap items-center justify-between gap-4">
          <p className="font-handwritten text-xl text-[#483A33] m-0">
            — {current.author} ({current.context})
          </p>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous fictional parent perspective"
              className="w-11 h-11 rounded-full bg-[#FFFEFA] border border-[#E5DBCC] inline-flex items-center justify-center text-[#294A37] hover:bg-[#DCECC3] cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next fictional parent perspective"
              className="w-11 h-11 rounded-full bg-[#FFFEFA] border border-[#E5DBCC] inline-flex items-center justify-center text-[#294A37] hover:bg-[#DCECC3] cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick dots */}
      <div className="flex items-center justify-center gap-2">
        {PARENT_PERSPECTIVES.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setIndex(idx)}
            aria-label={`View perspective from ${p.author}`}
            className={`h-3 rounded-full transition-all cursor-pointer ${
              idx === index ? 'w-8 bg-[#426B50]' : 'w-3 bg-[#E5DBCC] hover:bg-[#C6DDB0]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
