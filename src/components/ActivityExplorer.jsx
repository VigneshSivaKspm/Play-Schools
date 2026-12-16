import React, { useState } from 'react';
import {
  Palette,
  Shapes,
  Blocks,
  Sprout,
  BookOpen,
  Smile,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  ACTIVITY_MODES,
  MINI_STORY_SEQUENCE,
  ACTIVITY_EXPLORER_NOTICE,
} from '../data/activityPreviews';
import ColourDiscovery from './ColourDiscovery';
import ShapeExplorer from './ShapeExplorer';
import CountingPreview from './CountingPreview';
import NatureDiscovery from './NatureDiscovery';
import FeelingsPreview from './FeelingsPreview';
import DemoNotice from './DemoNotice';

const ICON_MAP = { Palette, Shapes, Blocks, Sprout, BookOpen, Smile };

function MiniStorySequence() {
  const [stepIndex, setStepIndex] = useState(0);
  const current = MINI_STORY_SEQUENCE[stepIndex];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {MINI_STORY_SEQUENCE.map((scene, idx) => (
            <button
              key={scene.step}
              type="button"
              onClick={() => setStepIndex(idx)}
              aria-pressed={stepIndex === idx}
              className={`px-4 py-2 rounded-full text-sm font-bold border-2 cursor-pointer transition-all ${
                stepIndex === idx
                  ? 'bg-[#294A37] text-[#FFF9EF] border-[#294A37]'
                  : 'bg-[#FFFEFA] text-[#294A37] border-[#E5DBCC]'
              }`}
            >
              Scene {scene.step}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
            disabled={stepIndex === 0}
            aria-label="Previous story scene"
            className="w-10 h-10 rounded-full bg-[#FFFEFA] border border-[#E5DBCC] inline-flex items-center justify-center disabled:opacity-40 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 text-[#294A37]" />
          </button>
          <button
            type="button"
            onClick={() => setStepIndex((prev) => Math.min(MINI_STORY_SEQUENCE.length - 1, prev + 1))}
            disabled={stepIndex === MINI_STORY_SEQUENCE.length - 1}
            aria-label="Next story scene"
            className="w-10 h-10 rounded-full bg-[#FFFEFA] border border-[#E5DBCC] inline-flex items-center justify-center disabled:opacity-40 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 text-[#294A37]" />
          </button>
        </div>
      </div>

      <div
        className="rounded-3xl p-6 sm:p-8 border-2 border-[#E5DBCC] grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
        style={{ backgroundColor: current.bg }}
      >
        <div className="md:col-span-5">
          <svg viewBox="0 0 220 160" className="w-52 h-40 mx-auto" role="img" aria-label={current.title}>
            <rect x="10" y="10" width="200" height="140" rx="24" fill="#FFFEFA" stroke="#E5DBCC" strokeWidth="3" />
            <path d="M20 120 Q110 95 200 120 V140 H20 Z" fill="#C9A882" />
            {current.step === 1 && <ellipse cx="110" cy="108" rx="14" ry="9" fill="#826018" />}
            {current.step === 2 && (
              <>
                <circle cx="165" cy="45" r="20" fill="#FFE397" />
                <ellipse cx="110" cy="112" rx="14" ry="8" fill="#826018" />
                <circle cx="95" cy="75" r="4" fill="#356781" />
                <circle cx="115" cy="84" r="4" fill="#356781" />
                <circle cx="126" cy="70" r="4" fill="#356781" />
              </>
            )}
            {current.step === 3 && (
              <>
                <path d="M110 112 V65" stroke="#426B50" strokeWidth="6" strokeLinecap="round" />
                <path d="M110 78 C86 64 78 44 96 42 C108 50 110 66 110 78 Z" fill="#426B50" />
                <path d="M110 74 C134 60 142 40 124 38 C112 46 110 62 110 74 Z" fill="#6FA37E" />
              </>
            )}
          </svg>
        </div>
        <div className="md:col-span-7 space-y-2">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-[#FFFEFA] text-[#426B50]">
            Scene {current.step} of {MINI_STORY_SEQUENCE.length}
          </span>
          <h4 className="font-heading font-bold text-2xl sm:text-3xl text-[#294A37] m-0">
            {current.title}
          </h4>
          <p className="text-base text-[#483A33] leading-relaxed m-0">{current.caption}</p>
        </div>
      </div>
    </div>
  );
}

export default function ActivityExplorer() {
  const [activeMode, setActiveMode] = useState(ACTIVITY_MODES[0].id);

  return (
    <div className="activity-board p-5 sm:p-8 lg:p-10 space-y-7">
      {/* Mode Selector Tabs */}
      <div role="tablist" aria-label="Interactive Learning Activity Modes" className="flex flex-wrap gap-2.5">
        {ACTIVITY_MODES.map((mode) => {
          const Icon = ICON_MAP[mode.icon] || Palette;
          const isSelected = activeMode === mode.id;
          return (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveMode(mode.id)}
              className={`activity-tab-pill ${isSelected ? 'is-active' : ''}`}
            >
              <Icon className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span>{mode.label}</span>
            </button>
          );
        })}
      </div>

      {/* Central Discovery Canvas */}
      <div className="rounded-[28px] bg-[#FFFEFA] border border-[#E5DBCC] p-5 sm:p-7">
        {activeMode === 'colours' && <ColourDiscovery />}
        {activeMode === 'shapes' && <ShapeExplorer />}
        {activeMode === 'counting' && <CountingPreview />}
        {activeMode === 'nature' && <NatureDiscovery />}
        {activeMode === 'story' && <MiniStorySequence />}
        {activeMode === 'feelings' && <FeelingsPreview />}
      </div>

      {/* Parent Info Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-1">
        <DemoNotice className="flex-1">{ACTIVITY_EXPLORER_NOTICE}</DemoNotice>
        <a href="#programmes" className="btn-leo-primary shrink-0">
          <span>Explore Programmes</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
