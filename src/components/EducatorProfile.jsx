import React from 'react';

function EducatorPortraitIllustration({ initials, bg, accent }) {
  return (
    <div
      className="photo-arch w-28 h-32 mx-auto flex flex-col items-center justify-center relative overflow-hidden"
      style={{ backgroundColor: bg }}
      role="img"
      aria-label={`Fictional educator illustration avatar (${initials})`}
    >
      <svg viewBox="0 0 110 120" className="w-full h-full" aria-hidden="true">
        <circle cx="55" cy="46" r="21" fill="#D5986D" />
        <path d="M33 46 A22 22 0 0 1 77 46 C77 26 33 26 33 46 Z" fill="#312622" />
        <path d="M22 118 C22 86 88 86 88 118 Z" fill={accent} />
        <circle cx="48" cy="46" r="2" fill="#312622" />
        <circle cx="62" cy="46" r="2" fill="#312622" />
        <path d="M50 54 Q55 59 60 54" fill="none" stroke="#312622" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export default function EducatorProfile({ educator, index }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={Math.min((index % 4) * 60, 180)}
      className="rounded-[28px] bg-[#FFFEFA] border border-[#E5DBCC] p-5 sm:p-6 shadow-xs flex flex-col gap-4 text-center"
    >
      <EducatorPortraitIllustration
        initials={educator.initials}
        bg={educator.bg}
        accent={educator.accent}
      />

      <div>
        <span
          className="inline-block px-3 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider mb-1.5"
          style={{ backgroundColor: educator.bg, color: educator.accent }}
        >
          Fictional Profile {educator.number}
        </span>
        <h3 className="font-heading font-bold text-xl text-[#294A37] m-0">
          {educator.name}
        </h3>
        <p className="text-sm font-bold text-[#6F625A] mt-0.5 m-0">
          {educator.role}
        </p>
      </div>

      <div className="pt-2 border-t border-[#F8F1E4] flex flex-wrap justify-center gap-1.5">
        {educator.focus.map((area) => (
          <span
            key={area}
            className="px-2.5 py-1 rounded-full bg-[#FFF9EF] border border-[#E5DBCC] text-xs font-semibold text-[#483A33]"
          >
            {area}
          </span>
        ))}
      </div>
    </article>
  );
}
