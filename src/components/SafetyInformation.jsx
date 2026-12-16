import React from 'react';
import {
  DoorOpen,
  UserRoundCheck,
  Users,
  House,
  Droplets,
  Blocks,
  PhoneCall,
  HeartPulse,
  Apple,
  HeartHandshake,
  ShieldCheck,
  Lock,
} from 'lucide-react';

const ICON_MAP = {
  DoorOpen,
  UserRoundCheck,
  Users,
  House,
  Droplets,
  Blocks,
  PhoneCall,
  HeartPulse,
  Apple,
  HeartHandshake,
  ShieldCheck,
  Lock,
};

export default function SafetyInformation({ items }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
      {items.map((item, idx) => {
        const Icon = ICON_MAP[item.icon] || ShieldCheck;
        return (
          <article
            key={item.id}
            data-aos="fade-up"
            data-aos-delay={Math.min((idx % 3) * 60, 180)}
            className="rounded-[24px] bg-[#213E2E] border border-[#426B50] p-5 sm:p-6 flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#294A37] border border-[#426B50] text-[#DCECC3]">
                <Icon className="w-5 h-5" strokeWidth={1.85} aria-hidden="true" />
              </span>
              <span className="font-handwritten text-xl text-[#FFE397]">{item.number}</span>
            </div>
            <h3 className="font-heading font-bold text-xl text-[#FFF9EF] m-0">
              {item.title}
            </h3>
            <p className="text-sm sm:text-[15px] text-[#DCE8DF] leading-relaxed m-0">
              {item.description}
            </p>
          </article>
        );
      })}
    </div>
  );
}
