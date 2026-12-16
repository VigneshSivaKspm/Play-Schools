import React, { useState } from 'react';
import {
  Sun,
  CloudSun,
  Blocks,
  Users,
  Shapes,
  Apple,
  Sprout,
  Palette,
  BookOpen,
  HeartHandshake,
  ShieldCheck,
  Music,
  Smile,
  Puzzle,
  Utensils,
  Trees,
  Paintbrush,
  Star,
  Heart,
  Clock,
} from 'lucide-react';
import { ROUTINE_MODES, DAILY_ROUTINES, ROUTINE_NOTICE } from '../data/dailyRoutines';
import DemoNotice from './DemoNotice';

const ICON_MAP = {
  Sun,
  CloudSun,
  Blocks,
  Users,
  Shapes,
  Apple,
  Sprout,
  Palette,
  BookOpen,
  HeartHandshake,
  ShieldCheck,
  Music,
  Smile,
  Puzzle,
  Utensils,
  Trees,
  Paintbrush,
  Star,
  Heart,
};

export default function DailyRoutineTimeline() {
  const [activeMode, setActiveMode] = useState('half-day');
  const steps = DAILY_ROUTINES[activeMode] || DAILY_ROUTINES['half-day'];

  return (
    <div className="space-y-8">
      {/* Mode Controls */}
      <div
        role="tablist"
        aria-label="Illustrative Daily Routine Modes"
        className="flex flex-wrap gap-3"
      >
        {ROUTINE_MODES.map((mode) => {
          const isSelected = activeMode === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveMode(mode.id)}
              className={`text-left px-5 py-3 rounded-2xl border-2 transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#294A37] text-[#FFF9EF] border-[#294A37] shadow-md'
                  : 'bg-[#FFFEFA] text-[#294A37] border-[#E5DBCC] hover:bg-[#EAF4DA]'
              }`}
            >
              <span className="block font-heading font-bold text-base leading-tight">
                {mode.label}
              </span>
              <span
                className={`block text-xs mt-0.5 ${
                  isSelected ? 'text-[#DCECC3]' : 'text-[#6F625A]'
                }`}
              >
                {mode.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Storybook Timeline */}
      <div className="relative pl-6 sm:pl-10 space-y-4">
        <div
          className="absolute left-3 sm:left-5 top-3 bottom-3 w-1 rounded-full bg-[#DCECC3]"
          aria-hidden="true"
        />

        {steps.map((step, idx) => {
          const Icon = ICON_MAP[step.icon] || Clock;
          return (
            <div
              key={`${activeMode}-${step.time}-${idx}`}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 45, 250)}
              className="relative flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 rounded-[24px] p-4 sm:p-5 border border-[#E5DBCC] shadow-xs"
              style={{ backgroundColor: step.color }}
            >
              {/* Timeline marker dot */}
              <span
                className="absolute -left-[22px] sm:-left-[30px] top-6 sm:top-1/2 sm:-translate-y-1/2 w-5 h-5 rounded-full bg-[#426B50] border-4 border-[#FFF9EF]"
                aria-hidden="true"
              />

              <div className="flex items-center gap-3 shrink-0 sm:min-w-[140px]">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#FFFEFA] border border-[#E5DBCC] text-[#294A37]">
                  <Icon className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFFEFA] text-xs font-extrabold text-[#294A37] border border-[#E5DBCC]">
                  {step.time}
                </span>
              </div>

              <div className="flex-1">
                <h3 className="font-heading font-bold text-xl text-[#294A37] m-0">
                  {step.activity}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#483A33] mt-0.5 m-0">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <DemoNotice>{ROUTINE_NOTICE}</DemoNotice>
    </div>
  );
}
