import React from 'react';

export default function ObservationExample({ item, index }) {
  const tiltClass = index % 2 === 0 ? 'scrapbook-tilt-left' : 'scrapbook-tilt-right';

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={Math.min(index * 60, 240)}
      className={`scrapbook-polaroid ${tiltClass} flex flex-col gap-3.5`}
      style={{ backgroundColor: item.bg }}
    >
      <span className="scrapbook-tape" aria-hidden="true" />
      <div className="flex items-center justify-between pt-2">
        <span
          className="px-3 py-1 rounded-full bg-[#FFFEFA] text-xs font-extrabold"
          style={{ color: item.accent }}
        >
          {item.number}
        </span>
        <span className="font-handwritten text-base text-[#6F625A]">Fictional Example</span>
      </div>

      <h3 className="font-heading font-bold text-xl text-[#294A37] m-0">
        {item.activity}
      </h3>

      <div className="rounded-2xl bg-[#FFFEFA] border border-[#E5DBCC] p-4 space-y-2.5 flex-1">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#6F625A] m-0">
            Illustrative Observation
          </p>
          <p className="text-sm sm:text-[15px] text-[#483A33] font-semibold mt-0.5 m-0">
            “{item.observation}”
          </p>
        </div>
        <div className="pt-2 border-t border-[#F8F1E4]">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#426B50] m-0">
            Learning Context
          </p>
          <p className="text-sm text-[#483A33] mt-0.5 m-0">{item.context}</p>
        </div>
      </div>
    </article>
  );
}
