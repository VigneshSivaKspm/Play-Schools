import React from 'react';
import { Heart } from 'lucide-react';

export default function SettlingInJourney({ principles }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {principles.map((item, idx) => (
        <article
          key={item.id}
          data-aos="fade-up"
          data-aos-delay={Math.min(idx * 55, 240)}
          className="rounded-[24px] bg-[#FFFEFA] border border-[#E9BAC3] p-5 shadow-xs space-y-2"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#984B60]">
              <Heart className="w-3.5 h-3.5 fill-[#F2CDD4]" aria-hidden="true" />
              Principle {item.number}
            </span>
          </div>
          <h3 className="font-heading font-bold text-xl text-[#294A37] m-0">
            {item.title}
          </h3>
          <p className="text-sm sm:text-[15px] text-[#483A33] leading-relaxed m-0">
            {item.description}
          </p>
        </article>
      ))}
    </div>
  );
}
