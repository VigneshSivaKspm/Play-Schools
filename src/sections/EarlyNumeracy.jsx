import React, { useState } from 'react';
import { NUMERACY_ACTIVITIES } from '../data/numeracyActivities';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';

export default function EarlyNumeracy() {
  const [activeId, setActiveId] = useState(NUMERACY_ACTIVITIES[0].id);
  const current =
    NUMERACY_ACTIVITIES.find((n) => n.id === activeId) || NUMERACY_ACTIVITIES[0];

  return (
    <section
      id="early-numeracy"
      aria-labelledby="numeracy-heading"
      className="leo-section-pad bg-[#FFF3CC]/60"
    >
      <div className="leo-container space-y-9" data-aos="fade-up">
        <SectionHeading
          id="numeracy-heading"
          label="08 / NUMBERS, SHAPES AND PATTERNS"
          title="Finding Little Patterns Everywhere."
          description="Early mathematical experiences can involve exploring quantities, shapes, sizes, patterns and relationships through familiar objects and playful activities."
        />

        {/* Educational Play Table */}
        <div className="rounded-[34px] bg-[#FFFEFA] border-2 border-[#F0D98A] p-6 sm:p-9 shadow-md space-y-6">
          <div role="tablist" aria-label="Early Numeracy Experiences" className="flex flex-wrap gap-2.5">
            {NUMERACY_ACTIVITIES.map((act) => {
              const isSelected = act.id === activeId;
              return (
                <button
                  key={act.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(act.id)}
                  className={`px-4 py-2.5 rounded-full text-sm font-bold border-2 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#294A37] text-[#FFF9EF] border-[#294A37]'
                      : 'bg-[#FFF9EF] text-[#294A37] border-[#E5DBCC] hover:bg-[#FFF3CC]'
                  }`}
                >
                  {act.shortLabel}
                </button>
              );
            })}
          </div>

          <div
            className="rounded-3xl p-6 sm:p-8 border border-[#E5DBCC] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            style={{ backgroundColor: current.bg }}
          >
            <div className="lg:col-span-5">
              {/* Wooden number blocks & geometric shapes illustration */}
              <svg viewBox="0 0 280 180" className="w-full max-w-[280px] mx-auto" role="img" aria-label={current.visualCaption}>
                <rect x="8" y="8" width="264" height="164" rx="22" fill="#FFFEFA" stroke="#E5DBCC" strokeWidth="3" />
                <rect x="34" y="42" width="46" height="46" rx="10" fill="#FFE397" stroke="#826018" strokeWidth="2.5" />
                <text x="57" y="72" textAnchor="middle" fontSize="22" fontWeight="800" fill="#826018">1</text>
                <rect x="92" y="42" width="46" height="46" rx="10" fill="#F5B28A" stroke="#A64F2B" strokeWidth="2.5" />
                <text x="115" y="72" textAnchor="middle" fontSize="22" fontWeight="800" fill="#A64F2B">2</text>
                <rect x="150" y="42" width="46" height="46" rx="10" fill="#DCECC3" stroke="#294A37" strokeWidth="2.5" />
                <text x="173" y="72" textAnchor="middle" fontSize="22" fontWeight="800" fill="#294A37">3</text>
                <circle cx="228" cy="65" r="21" fill="#DDD7F4" stroke="#66548E" strokeWidth="2.5" />
                {/* Pattern Row */}
                <circle cx="58" cy="128" r="14" fill="#F5B28A" />
                <rect x="92" y="114" width="28" height="28" rx="6" fill="#DCEEF8" />
                <circle cx="152" cy="128" r="14" fill="#F5B28A" />
                <rect x="186" y="114" width="28" height="28" rx="6" fill="#DCEEF8" />
              </svg>
            </div>

            <div className="lg:col-span-7 space-y-3">
              <span
                className="inline-block px-3 py-1 rounded-full bg-[#FFFEFA] text-xs font-extrabold"
                style={{ color: current.accent }}
              >
                Illustrative Numeracy Experience
              </span>
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#294A37] m-0">
                {current.title}
              </h3>
              <p className="text-base text-[#483A33] leading-relaxed m-0">
                {current.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {current.items.map((ex) => (
                  <span
                    key={ex}
                    className="px-3.5 py-1.5 rounded-full bg-[#FFFEFA] border border-[#E5DBCC] text-xs sm:text-sm font-bold text-[#294A37]"
                  >
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <DemoNotice>
            Playful numeracy concepts are shown without performance scoring, formal testing or fixed numerical expectations by age.
          </DemoNotice>
        </div>
      </div>
    </section>
  );
}
