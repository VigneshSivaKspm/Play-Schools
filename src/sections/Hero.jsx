import React from 'react';
import { ArrowRight, Clock, Sparkles, Blocks, HeartHandshake, Compass, Sprout } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import OrganicPhotoFrame from '../components/OrganicPhotoFrame';
import IllustratedFlower from '../components/IllustratedFlower';
import DecorativeCloud from '../components/DecorativeCloud';
import GardenLandscape from '../components/GardenLandscape';

const RIBBON_PRINCIPLES = [
  { label: 'Playful Learning', icon: Blocks, bg: '#FFF3CC', color: '#826018' },
  { label: 'Caring Guidance', icon: HeartHandshake, bg: '#FDE8DA', color: '#A64F2B' },
  { label: 'Creative Discovery', icon: Compass, bg: '#ECE8FA', color: '#66548E' },
  { label: 'Individual Growth', icon: Sprout, bg: '#EAF4DA', color: '#294A37' },
];

export default function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative bg-[#FFF9EF] pt-6 sm:pt-10 pb-8 overflow-hidden"
    >
      {/* Decorative static paper-cut clouds & sunshine */}
      <div className="pointer-events-none select-none absolute inset-x-0 top-0 overflow-hidden" aria-hidden="true">
        <div className="leo-container relative h-28">
          <DecorativeCloud className="w-28 sm:w-36 h-auto absolute left-4 top-2 opacity-90" />
          <DecorativeCloud className="w-24 sm:w-32 h-auto absolute right-12 top-6 opacity-80 hidden sm:block" />
          <svg
            viewBox="0 0 110 110"
            className="w-20 h-20 sm:w-24 sm:h-24 absolute right-2 sm:right-8 -top-1 opacity-90"
          >
            <circle cx="55" cy="55" r="28" fill="#FFE397" />
            <circle cx="55" cy="55" r="40" fill="#FFE397" opacity="0.28" />
          </svg>
        </div>
      </div>

      <div className="leo-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center min-h-[auto] lg:min-h-[700px]">
          {/* Left Typography Column */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <div className="hero-reveal-stage-1 flex flex-wrap items-center gap-2.5">
              <span className="storybook-chapter-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#A64F2B]" aria-hidden="true" />
                WELCOME TO {BRAND_CONFIG.businessName.toUpperCase()}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F8F1E4] border border-[#E5DBCC] text-xs font-bold text-[#6F625A]">
                Fictional Demonstration
              </span>
            </div>

            <h1
              id="hero-heading"
              className="leo-hero-h1 text-[#426B50] m-0 hero-reveal-stage-1"
            >
              Little Minds.{' '}
              <span className="block mt-1">
                <span className="text-[#A64F2B]">Wonderful</span>{' '}
                <span className="text-[#66548E]">Worlds.</span>
              </span>
            </h1>

            <p className="hero-reveal-stage-2 text-[17px] sm:text-[19px] text-[#483A33] leading-relaxed max-w-xl m-0">
              A joyful early learning experience where little explorers can discover, imagine, create and grow through meaningful play, caring interactions and everyday adventures.
            </p>

            <div className="hero-reveal-stage-2 flex flex-wrap items-center gap-3.5 pt-1">
              <a href="#programmes" className="btn-leo-primary">
                <span>Discover Our Programmes</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a href="#daily-routine" className="btn-leo-secondary">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>Explore a Day at LEO</span>
              </a>
            </div>

            <div className="hero-reveal-stage-2 flex items-center gap-3 pt-1">
              <IllustratedFlower
                className="w-9 h-9 hero-flower-seq-1"
                petalColor="#F5B28A"
                centerColor="#FFE397"
              />
              <p className="font-handwritten text-2xl text-[#A64F2B] m-0">
                “Every little discovery matters.”
              </p>
            </div>
          </div>

          {/* Right Signature Three-Frame Storybook Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative grid grid-cols-12 gap-4 items-end">
              {/* Main Large Arch Frame */}
              <div className="col-span-12 sm:col-span-8 hero-photo-reveal">
                <OrganicPhotoFrame
                  src="/assets/images/hero/hero-classroom.svg"
                  alt="Representative storybook illustration of young children playing with wooden blocks in a bright supervised LEO Play School classroom"
                  shape="arch"
                  eager
                />
              </div>

              {/* Supporting Frames Stack */}
              <div className="col-span-12 sm:col-span-4 grid grid-cols-2 sm:grid-cols-1 gap-4 hero-photo-reveal">
                <OrganicPhotoFrame
                  src="/assets/images/hero/hero-reading.svg"
                  alt="Representative storybook illustration of an educator reading a picture book to young children"
                  shape="circle"
                  eager
                />
                <OrganicPhotoFrame
                  src="/assets/images/hero/hero-hands-painting.svg"
                  alt="Representative storybook illustration of children painting colourful shapes at a wooden studio table"
                  shape="rounded"
                  eager
                />
              </div>
            </div>

            {/* Decorative Sequential Flowers & Wooden Blocks */}
            <div className="hidden sm:flex items-center justify-between mt-3 px-4 pointer-events-none select-none" aria-hidden="true">
              <div className="flex items-center gap-2">
                <IllustratedFlower
                  className="w-9 h-9 hero-flower-seq-1"
                  petalColor="#DCECC3"
                  centerColor="#FFE397"
                />
                <IllustratedFlower
                  className="w-7 h-7 hero-flower-seq-2"
                  petalColor="#DDD7F4"
                  centerColor="#F5B28A"
                />
                <IllustratedFlower
                  className="w-8 h-8 hero-flower-seq-3"
                  petalColor="#F5B28A"
                  centerColor="#FFE397"
                />
              </div>
              {/* Wooden alphabet blocks & butterfly */}
              <svg viewBox="0 0 180 48" className="w-40 h-auto">
                <rect x="10" y="10" width="28" height="28" rx="6" fill="#FFE397" stroke="#826018" strokeWidth="2" />
                <text x="24" y="30" textAnchor="middle" fontSize="15" fontWeight="800" fill="#826018">L</text>
                <rect x="44" y="10" width="28" height="28" rx="6" fill="#F5B28A" stroke="#A64F2B" strokeWidth="2" />
                <text x="58" y="30" textAnchor="middle" fontSize="15" fontWeight="800" fill="#A64F2B">E</text>
                <rect x="78" y="10" width="28" height="28" rx="6" fill="#DCECC3" stroke="#294A37" strokeWidth="2" />
                <text x="92" y="30" textAnchor="middle" fontSize="15" fontWeight="800" fill="#294A37">O</text>
                <ellipse cx="142" cy="20" rx="10" ry="7" fill="#DDD7F4" />
                <ellipse cx="158" cy="20" rx="10" ry="7" fill="#DDD7F4" />
                <rect x="148" y="12" width="4" height="18" rx="2" fill="#483A33" />
              </svg>
            </div>
          </div>
        </div>

        {/* Hero Learning Ribbon */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {RIBBON_PRINCIPLES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="rounded-2xl px-4 py-3.5 border border-[#E5DBCC] flex items-center gap-3 shadow-xs"
                style={{ backgroundColor: item.bg }}
              >
                <span
                  className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#FFFEFA] shrink-0"
                  style={{ color: item.color }}
                >
                  <Icon className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
                </span>
                <span className="font-heading font-bold text-base sm:text-lg text-[#294A37] leading-tight">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle Garden Hill Base */}
      <div className="mt-8">
        <GardenLandscape className="w-full h-16 sm:h-24" variant="hero" />
      </div>
    </section>
  );
}
