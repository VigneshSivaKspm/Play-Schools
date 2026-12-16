import React from 'react';
import {
  SCHOOL_DIRECTOR,
  EDUCATORS,
  EDUCATOR_NOTICE,
} from '../data/educators';
import SectionHeading from '../components/SectionHeading';
import EducatorProfile from '../components/EducatorProfile';
import DemoNotice from '../components/DemoNotice';

export default function EducatorsAndCareTeam() {
  return (
    <section
      id="educators"
      aria-labelledby="educators-heading"
      className="leo-section-pad bg-[#F8F1E4]"
    >
      <div className="leo-container space-y-10">
        <SectionHeading
          id="educators-heading"
          label="15 / THE PEOPLE BEHIND THE LITTLE DISCOVERIES"
          title="Caring Guidance. Thoughtful Learning."
          description="Early childhood educators can play an important role in supporting children's curiosity, relationships, participation and everyday learning experiences."
        />

        {/* Prominent Fictional School Director Composition */}
        <article
          data-aos="fade-up"
          className="rounded-[34px] bg-[#EAF4DA] border-2 border-[#C6DDB0] p-6 sm:p-9 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-7 items-center"
        >
          <div className="lg:col-span-4 flex flex-col items-center text-center">
            <div
              className="photo-arch w-44 h-52 bg-[#FFFEFA] flex items-center justify-center mb-4"
              role="img"
              aria-label="Fictional director illustration portrait"
            >
              <svg viewBox="0 0 160 190" className="w-full h-full" aria-hidden="true">
                <rect width="160" height="190" fill="#FFF9EF" />
                <circle cx="80" cy="68" r="32" fill="#B87A52" />
                <path d="M46 68 A34 34 0 0 1 114 68 C114 38 46 38 46 68 Z" fill="#312622" />
                <circle cx="80" cy="30" r="13" fill="#312622" />
                <path d="M32 190 C32 132 128 132 128 190 Z" fill="#426B50" />
                <circle cx="69" cy="68" r="3" fill="#312622" />
                <circle cx="91" cy="68" r="3" fill="#312622" />
                <circle cx="80" cy="60" r="2.2" fill="#A64F2B" />
                <path d="M72 80 Q80 87 88 80" fill="none" stroke="#312622" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
            <span className="px-3.5 py-1 rounded-full bg-[#FFFEFA] text-xs font-extrabold text-[#294A37]">
              Fictional Leadership Profile
            </span>
            <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#294A37] mt-2 mb-0">
              {SCHOOL_DIRECTOR.name}
            </h3>
            <p className="text-sm font-bold text-[#426B50] m-0">
              {SCHOOL_DIRECTOR.role}
            </p>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <div className="rounded-3xl bg-[#FFFEFA] border border-[#C6DDB0] p-6">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#426B50] mb-2">
                Sample Director's Message (Fictional Demonstration)
              </p>
              <blockquote className="m-0 text-base sm:text-lg text-[#483A33] leading-relaxed font-semibold">
                “{SCHOOL_DIRECTOR.message}”
              </blockquote>
            </div>

            <div className="flex flex-wrap gap-2">
              {SCHOOL_DIRECTOR.focusAreas.map((area) => (
                <span
                  key={area}
                  className="px-3.5 py-1.5 rounded-full bg-[#FFFEFA] border border-[#C6DDB0] text-xs sm:text-sm font-bold text-[#294A37]"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* 8 Fictional Educator Profiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {EDUCATORS.map((edu, idx) => (
            <EducatorProfile key={edu.id} educator={edu} index={idx} />
          ))}
        </div>

        <DemoNotice>{EDUCATOR_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
