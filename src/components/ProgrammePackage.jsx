import React from 'react';
import { ArrowRight, Check } from 'lucide-react';

export default function ProgrammePackage({ pkg, index, onSelectPackage }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={Math.min((index % 3) * 60, 180)}
      className="rounded-[30px] p-6 sm:p-7 border-2 shadow-xs flex flex-col justify-between gap-5"
      style={{ backgroundColor: pkg.bg, borderColor: pkg.border }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span
            className="px-3 py-1 rounded-full bg-[#FFFEFA] text-xs font-extrabold"
            style={{ color: pkg.accent }}
          >
            {pkg.number}
          </span>
          <span className="text-xs font-bold text-[#483A33] bg-[#FFFEFA]/80 px-3 py-1 rounded-full">
            {pkg.ageRange}
          </span>
        </div>

        <div>
          <h3 className="font-heading font-bold text-2xl text-[#294A37] m-0">
            {pkg.title}
          </h3>
          <p className="text-sm font-bold text-[#6F625A] mt-0.5 m-0">
            Programme: {pkg.programmeName}
          </p>
        </div>

        <div className="rounded-2xl bg-[#FFFEFA] border border-[#E5DBCC] px-4 py-3">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#6F625A] m-0">
            {pkg.billingNote}
          </p>
          <p
            className="font-heading font-extrabold text-3xl sm:text-4xl mt-0.5 m-0"
            style={{ color: pkg.accent }}
          >
            {pkg.price}
          </p>
        </div>

        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#426B50] mb-2">
            Sample Programme Inclusions
          </p>
          <ul className="space-y-1.5 text-sm text-[#483A33] list-none p-0 m-0">
            {pkg.inclusions.map((inc) => (
              <li key={inc} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#426B50] shrink-0 mt-0.5" strokeWidth={2.4} aria-hidden="true" />
                <span>{inc}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onSelectPackage(pkg)}
        className="btn-leo-primary w-full justify-center !min-h-[48px] text-sm"
      >
        <span>{pkg.ctaLabel}</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>
    </article>
  );
}
