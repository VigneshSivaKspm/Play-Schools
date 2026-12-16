import React from 'react';
import { SCHOOL_READINESS_AREAS, READINESS_NOTICE } from '../data/schoolReadiness';
import DemoNotice from './DemoNotice';

export default function SchoolReadinessPathway() {
  return (
    <div className="space-y-7">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SCHOOL_READINESS_AREAS.map((area, idx) => (
          <article
            key={area.id}
            data-aos="fade-up"
            data-aos-delay={Math.min((idx % 4) * 65, 220)}
            className="rounded-[28px] p-5 sm:p-6 border border-[#E5DBCC] shadow-xs flex flex-col justify-between gap-3"
            style={{
              backgroundColor: area.bg,
              marginTop: idx % 2 === 1 ? '0.5rem' : undefined,
            }}
          >
            <div className="flex items-center justify-between">
              <span
                className="px-3 py-1 rounded-full bg-[#FFFEFA] text-xs font-extrabold"
                style={{ color: area.accent }}
              >
                Step {area.step}
              </span>
              <span className="font-handwritten text-base text-[#6F625A]">Growing Gently</span>
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl text-[#294A37] mb-1.5">
                {area.title}
              </h3>
              <p className="text-sm text-[#483A33] leading-relaxed m-0">
                {area.description}
              </p>
            </div>
          </article>
        ))}
      </div>
      <DemoNotice>{READINESS_NOTICE}</DemoNotice>
    </div>
  );
}
