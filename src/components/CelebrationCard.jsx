import React from 'react';
import { CalendarDays, ArrowRight } from 'lucide-react';

export default function CelebrationCard({ event, index, onOpen }) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={Math.min((index % 5) * 55, 220)}
      className="rounded-[26px] p-5 border border-[#E5DBCC] shadow-xs flex flex-col justify-between gap-4 transition-transform duration-200 hover:-translate-y-1"
      style={{ backgroundColor: event.bg }}
    >
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFEFA] text-xs font-extrabold"
            style={{ color: event.accent }}
          >
            <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
            {event.season}
          </span>
          <span className="font-handwritten text-lg text-[#6F625A]">{event.number}</span>
        </div>

        <h3 className="font-heading font-bold text-xl text-[#294A37] m-0">
          {event.title}
        </h3>
        <p className="text-sm text-[#483A33] leading-relaxed m-0">
          {event.description}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onOpen(event)}
        className="inline-flex items-center gap-1.5 text-sm font-extrabold cursor-pointer hover:underline text-left"
        style={{ color: event.accent }}
      >
        <span>View Concept Details</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>
    </article>
  );
}
