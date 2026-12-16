import React from 'react';
import { Apple, Droplets, Moon } from 'lucide-react';
import {
  EVERYDAY_CARE_FOOD_CATEGORIES,
  FOOD_CONSIDERATIONS,
  EVERYDAY_HYGIENE_ROUTINES,
  REST_AND_COMFORT_CARE,
  FOOD_DISCLAIMER,
} from '../data/everydayCare';
import DemoNotice from './DemoNotice';

export default function EverydayCareInformation() {
  return (
    <div className="space-y-8">
      {/* Part A: Food Categories */}
      <div className="rounded-[32px] bg-[#FFFEFA] border border-[#E5DBCC] p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#FDE8DA] text-[#A64F2B]">
            <Apple className="w-5 h-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#A64F2B] m-0">
              Part A — Sample Food Information Board
            </p>
            <h3 className="font-heading font-bold text-2xl text-[#294A37] m-0">
              Illustrative Snack &amp; Meal Concepts
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {EVERYDAY_CARE_FOOD_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="rounded-2xl p-4 border border-[#E5DBCC]"
              style={{ backgroundColor: cat.bg }}
            >
              <h4
                className="font-heading font-bold text-lg mb-1.5"
                style={{ color: cat.accent }}
              >
                {cat.title}
              </h4>
              <p className="text-xs sm:text-sm text-[#483A33] leading-relaxed m-0">
                {cat.examples}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-[#FFF9EF] border border-[#E5DBCC] p-4 sm:p-5">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#426B50] mb-2">
            Real-World Meal Planning Must Always Consider:
          </p>
          <div className="flex flex-wrap gap-2">
            {FOOD_CONSIDERATIONS.map((item) => (
              <span
                key={item}
                className="px-3 py-1 rounded-full bg-[#FFFEFA] border border-[#E5DBCC] text-xs sm:text-sm font-bold text-[#294A37]"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <DemoNotice>{FOOD_DISCLAIMER}</DemoNotice>
      </div>

      {/* Part B & C: Hygiene & Rest */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-[28px] bg-[#E8F4FB] border border-[#BDDCEE] p-6 sm:p-7 space-y-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#FFFEFA] text-[#356781]">
              <Droplets className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="font-heading font-bold text-2xl text-[#294A37] m-0">
              Part B — Everyday Hygiene
            </h3>
          </div>
          <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#483A33] list-none p-0 m-0">
            {EVERYDAY_HYGIENE_ROUTINES.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#356781] mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[28px] bg-[#F8F1E4] border border-[#E5DBCC] p-6 sm:p-7 space-y-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#FFFEFA] text-[#66548E]">
              <Moon className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="font-heading font-bold text-2xl text-[#294A37] m-0">
              Part C — Rest &amp; Comfort
            </h3>
          </div>
          <ul className="space-y-2.5 text-sm sm:text-[15px] text-[#483A33] list-none p-0 m-0">
            {REST_AND_COMFORT_CARE.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#66548E] mt-2 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
