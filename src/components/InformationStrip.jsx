import React from 'react';
import { MapPin, Phone, Sparkles } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export default function InformationStrip() {
  return (
    <div
      id="top"
      className="w-full bg-[#DCECC3] text-[#294A37] border-b border-[#C6DDB0]"
      data-aos="fade-in"
      data-aos-duration="600"
    >
      <div className="leo-container py-2">
        {/* Mobile Strip */}
        <div className="flex md:hidden items-center justify-between gap-2 text-xs font-semibold">
          <span className="truncate font-bold text-[#294A37]">
            {BRAND_CONFIG.businessName} — {BRAND_CONFIG.tagline}
          </span>
          <span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-[#FFFEFA] px-2.5 py-0.5 text-[10px] font-bold text-[#426B50] border border-[#C6DDB0]">
            Demo Site
          </span>
        </div>

        {/* Desktop & Tablet Strip */}
        <div className="hidden md:flex items-center justify-between gap-4 text-[13px] font-semibold">
          <div className="flex items-center gap-2 text-[#294A37]">
            <MapPin className="w-3.5 h-3.5 shrink-0 text-[#426B50]" strokeWidth={2} aria-hidden="true" />
            <span>{BRAND_CONFIG.location.label}</span>
            <span
              className="inline-flex items-center gap-1 rounded-full bg-[#FFFEFA]/90 px-2.5 py-0.5 text-[11px] font-bold text-[#426B50] border border-[#C6DDB0]"
              title="Frontend-only demonstration website"
            >
              <Sparkles className="w-3 h-3" aria-hidden="true" />
              Demonstration Website
            </span>
          </div>

          <div className="font-handwritten text-[18px] text-[#294A37] tracking-wide">
            Play. Explore. Imagine. Grow.
          </div>

          <div className="flex items-center gap-4 text-[#294A37]">
            <a
              href="#parent-resources"
              className="hover:text-[#A64F2B] transition-colors underline-offset-4 hover:underline"
            >
              Parent Information
            </a>
            <a
              href="#programmes"
              className="hover:text-[#A64F2B] transition-colors underline-offset-4 hover:underline"
            >
              Learning Programmes
            </a>
            <span className="inline-flex items-center gap-1.5 text-[#294A37] font-bold">
              <Phone className="w-3.5 h-3.5 text-[#426B50]" strokeWidth={2} aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.phone}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
