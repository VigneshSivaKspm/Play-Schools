import React from 'react';
import { MapPin, Phone, Mail, Clock, Sparkles } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import BrandLogo from './BrandLogo';
import DeveloperCredit from './DeveloperCredit';
import IllustratedFlower from './IllustratedFlower';
import CurvedSectionDivider from './CurvedSectionDivider';

export default function Footer({ onOpenLegal }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#294A37] text-[#FFF9EF] mt-8">
      {/* Curved hill transition above footer */}
      <CurvedSectionDivider fill="#294A37" bg="#FFF9EF" variant="wave" />

      <div className="leo-container pt-10 pb-12 sm:pt-14 sm:pb-16 space-y-12">
        {/* Top Footer Storybook Statement */}
        <div
          className="relative rounded-[34px] bg-[#213E2E] border border-[#426B50] p-7 sm:p-10 text-center overflow-hidden"
          data-aos="fade-in"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <IllustratedFlower className="w-9 h-9" petalColor="#F5B28A" centerColor="#FFE397" />
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#DCECC3]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              The Little Wonder Garden
            </span>
            <IllustratedFlower className="w-9 h-9" petalColor="#DDD7F4" centerColor="#FFE397" />
          </div>

          <p className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.1] text-[#FFF9EF] mb-3">
            Keep Playing. Keep Wondering. Keep Growing.
          </p>
          <p className="font-handwritten text-2xl sm:text-3xl text-[#FFE397] m-0">
            “{BRAND_CONFIG.tagline}”
          </p>
        </div>

        {/* Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo showTagline darkSurface size="footer" />
            <p className="text-sm sm:text-[15px] text-[#E2EDE6] leading-relaxed">
              A joyful early childhood education website demonstration celebrating curiosity, imagination, caring relationships, playful learning and meaningful little discoveries.
            </p>
            <div className="pt-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#DCECC3] mb-2">
                Social Channels (Demo Placeholders)
              </p>
              <div className="flex flex-wrap gap-2">
                {BRAND_CONFIG.socialMedia.map((s) => (
                  <span
                    key={s.name}
                    title={`${s.name} — ${s.note}`}
                    className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#1F3A2A] border border-[#426B50] text-xs font-bold text-[#FFF9EF]"
                  >
                    {s.name} (Demo)
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-heading font-bold text-lg text-[#FFE397]">Quick Navigation</h3>
            <ul className="space-y-2 text-sm text-[#E2EDE6] list-none p-0 m-0">
              <li><a href="#top" className="hover:text-[#FFE397] transition-colors">Home</a></li>
              <li><a href="#our-story" className="hover:text-[#FFE397] transition-colors">Our Story</a></li>
              <li><a href="#programmes" className="hover:text-[#FFE397] transition-colors">Learning Programmes</a></li>
              <li><a href="#play-philosophy" className="hover:text-[#FFE397] transition-colors">Learning Through Play</a></li>
              <li><a href="#learning-spaces" className="hover:text-[#FFE397] transition-colors">Our Learning Spaces</a></li>
              <li><a href="#educators" className="hover:text-[#FFE397] transition-colors">Educators</a></li>
              <li><a href="#parent-resources" className="hover:text-[#FFE397] transition-colors">Parent Corner</a></li>
              <li><a href="#admission-journey" className="hover:text-[#FFE397] transition-colors">Admissions</a></li>
              <li><a href="#contact" className="hover:text-[#FFE397] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Learning Programmes */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-heading font-bold text-lg text-[#FFE397]">Learning Programmes</h3>
            <ul className="space-y-2 text-sm text-[#E2EDE6] list-none p-0 m-0">
              <li><a href="#programmes" className="hover:text-[#FFE397] transition-colors">Toddler Discovery</a></li>
              <li><a href="#programmes" className="hover:text-[#FFE397] transition-colors">Playgroup</a></li>
              <li><a href="#programmes" className="hover:text-[#FFE397] transition-colors">Nursery / Pre-KG</a></li>
              <li><a href="#programmes" className="hover:text-[#FFE397] transition-colors">Lower Kindergarten</a></li>
              <li><a href="#programmes" className="hover:text-[#FFE397] transition-colors">Upper Kindergarten</a></li>
              <li><a href="#extended-care" className="hover:text-[#FFE397] transition-colors">Extended Care Concepts</a></li>
              <li><a href="#creative-expression" className="hover:text-[#FFE397] transition-colors">Creative Workshops</a></li>
              <li><a href="#programmes" className="hover:text-[#FFE397] transition-colors">Parent-and-Child Sessions</a></li>
            </ul>
          </div>

          {/* Parent Resources & Contact */}
          <div className="lg:col-span-3 space-y-5">
            <div className="space-y-2.5">
              <h3 className="font-heading font-bold text-lg text-[#FFE397]">Parent Resources</h3>
              <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm text-[#E2EDE6] list-none p-0 m-0">
                <li><a href="#daily-routine" className="hover:text-[#FFE397]">Daily Routine</a></li>
                <li><a href="#safety-wellbeing" className="hover:text-[#FFE397]">Safety &amp; Wellbeing</a></li>
                <li><a href="#settling-in" className="hover:text-[#FFE397]">Settling-In</a></li>
                <li><a href="#parent-partnership" className="hover:text-[#FFE397]">Partnership</a></li>
                <li><a href="#learning-scrapbook" className="hover:text-[#FFE397]">Observations</a></li>
                <li><a href="#school-readiness" className="hover:text-[#FFE397]">School Readiness</a></li>
                <li><a href="#parent-resources" className="hover:text-[#FFE397]">Resource Corner</a></li>
                <li><a href="#admission-enquiry" className="hover:text-[#FFE397]">Admission Demo</a></li>
              </ul>
            </div>

            <div className="rounded-2xl bg-[#213E2E] border border-[#426B50] p-4 space-y-2 text-xs sm:text-sm text-[#E2EDE6]">
              <p className="font-bold text-[#DCECC3] m-0">Contact Placeholders</p>
              <p className="flex items-start gap-2 m-0">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#DCECC3]" aria-hidden="true" />
                <span>{BRAND_CONFIG.location.fullPlaceholder}</span>
              </p>
              <p className="flex items-center gap-2 m-0">
                <Phone className="w-4 h-4 shrink-0 text-[#DCECC3]" aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.phone}</span>
              </p>
              <p className="flex items-center gap-2 m-0 break-all">
                <Mail className="w-4 h-4 shrink-0 text-[#DCECC3]" aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.generalEmail}</span>
              </p>
              <p className="flex items-center gap-2 m-0 break-all">
                <Mail className="w-4 h-4 shrink-0 text-[#DCECC3]" aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.admissionsEmail}</span>
              </p>
              <p className="flex items-center gap-2 m-0">
                <Clock className="w-4 h-4 shrink-0 text-[#DCECC3]" aria-hidden="true" />
                <span>Monday – Friday: 8:30 AM–5 PM</span>
              </p>
            </div>
          </div>
        </div>

        {/* Mandatory Disclaimers */}
        <div className="rounded-2xl bg-[#213E2E] border border-[#426B50] p-5 space-y-3 text-xs sm:text-[13px] text-[#DCE8DF] leading-relaxed">
          <p className="m-0">
            <strong className="text-[#FFE397]">Institutional Demonstration Disclaimer: </strong>
            {BRAND_CONFIG.disclaimers.institutional}
          </p>
          <p className="m-0">
            <strong className="text-[#DCECC3]">Child Privacy &amp; Imagery Notice: </strong>
            {BRAND_CONFIG.disclaimers.childPrivacy}
          </p>
        </div>

        {/* Legal Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-[#426B50] text-xs sm:text-sm text-[#DCE8DF]">
          <p className="m-0 text-center sm:text-left">
            © {currentYear} {BRAND_CONFIG.businessName}. All Rights Reserved. • Demonstration Website
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#FFE397] underline underline-offset-4 cursor-pointer"
            >
              Privacy Policy — Demo
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[#FFE397] underline underline-offset-4 cursor-pointer"
            >
              Terms &amp; Conditions — Demo
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('safeguarding')}
              className="hover:text-[#FFE397] underline underline-offset-4 cursor-pointer"
            >
              Child Safeguarding Information — Demo
            </button>
          </div>
        </div>
      </div>

      {/* Mandatory Permanent Developer Attribution */}
      <DeveloperCredit />
    </footer>
  );
}
