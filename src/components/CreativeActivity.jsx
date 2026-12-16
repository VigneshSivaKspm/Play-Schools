import React from 'react';

export default function CreativeActivity({ item, index }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={Math.min((index % 4) * 60, 200)}
      className="rounded-[26px] p-5 sm:p-6 border border-[#E5DBCC] shadow-xs flex flex-col justify-between gap-3 transition-transform duration-200 hover:-translate-y-1"
      style={{ backgroundColor: item.bg }}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className="px-3 py-1 rounded-full bg-[#FFFEFA] text-xs font-extrabold"
          style={{ color: item.textColor }}
        >
          {item.tag}
        </span>
        <span className="font-handwritten text-lg text-[#6F625A]">0{index + 1}</span>
      </div>
      <div>
        <h3 className="font-heading font-bold text-xl text-[#294A37] mb-1.5">
          {item.title}
        </h3>
        <p className="text-sm sm:text-[15px] text-[#483A33] leading-relaxed m-0">
          {item.description}
        </p>
      </div>
    </article>
  );
}
