import React from 'react';

export default function AdmissionStage({ stage, index }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={Math.min(index * 65, 260)}
      className="rounded-[26px] p-5 sm:p-6 border border-[#E5DBCC] shadow-xs flex flex-col justify-between gap-3"
      style={{ backgroundColor: stage.bg }}
    >
      <span
        className="self-start px-3 py-1 rounded-full bg-[#FFFEFA] text-xs font-extrabold"
        style={{ color: stage.accent }}
      >
        {stage.number}
      </span>
      <div>
        <h3 className="font-heading font-bold text-xl text-[#294A37] mb-1.5">
          {stage.title}
        </h3>
        <p className="text-sm text-[#483A33] leading-relaxed m-0">
          {stage.description}
        </p>
      </div>
    </article>
  );
}
