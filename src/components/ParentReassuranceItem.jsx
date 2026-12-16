import React from 'react';
import {
  HeartHandshake,
  Blocks,
  House,
  Sprout,
  Users,
  ShieldCheck,
} from 'lucide-react';
import IllustratedFlower from './IllustratedFlower';

const ICON_MAP = {
  HeartHandshake,
  Blocks,
  House,
  Sprout,
  Users,
  ShieldCheck,
};

export default function ParentReassuranceItem({ item, index }) {
  const Icon = ICON_MAP[item.icon] || Sprout;
  const isOffset = index % 2 === 1;

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={Math.min(index * 70, 350)}
      className={`relative rounded-[28px] p-6 sm:p-7 border border-[#E5DBCC] shadow-sm transition-transform duration-300 hover:-translate-y-1 ${
        isOffset ? 'lg:mt-8' : ''
      }`}
      style={{ backgroundColor: item.bg }}
    >
      <div className="flex items-start justify-between gap-3 mb-4">
        <span
          className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#FFFEFA] border border-[#E5DBCC]"
          style={{ color: item.accent }}
        >
          <Icon className="w-6 h-6" strokeWidth={1.85} aria-hidden="true" />
        </span>
        <div className="flex items-center gap-2">
          <span
            className="font-handwritten text-xl font-bold"
            style={{ color: item.accent }}
          >
            {item.number}
          </span>
          <IllustratedFlower
            className="w-7 h-7 opacity-85"
            petalColor="#FFFEFA"
            centerColor={item.accent}
          />
        </div>
      </div>

      <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#294A37] mb-2">
        {item.title}
      </h3>
      <p className="text-[15px] sm:text-base text-[#483A33] leading-relaxed m-0">
        {item.description}
      </p>
    </article>
  );
}
