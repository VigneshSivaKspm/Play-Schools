import React from 'react';
import { Sparkles } from 'lucide-react';
import { DOMAIN_ICON_MAP } from './LearningGarden';
import OrganicPhotoFrame from './OrganicPhotoFrame';

export default function LearningDomainViewer({ domain }) {
  if (!domain) return null;
  const Icon = DOMAIN_ICON_MAP[domain.illustrationType] || Sparkles;

  return (
    <div
      className="rounded-[32px] border-2 border-[#E5DBCC] p-6 sm:p-8 shadow-md transition-colors duration-300"
      style={{ backgroundColor: domain.bgColor }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
        <div className="lg:col-span-5">
          <OrganicPhotoFrame
            src={domain.image}
            alt={domain.alt}
            shape="soft-arch"
            caption={`${domain.number} • Illustrative Experience`}
          />
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-3">
            <span
              className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#FFFEFA] border border-[#E5DBCC]"
              style={{ color: domain.textColor }}
            >
              <Icon className="w-6 h-6" strokeWidth={1.85} aria-hidden="true" />
            </span>
            <div>
              <p
                className="text-xs font-extrabold uppercase tracking-wider m-0"
                style={{ color: domain.textColor }}
              >
                {domain.number}
              </p>
              <h3 className="leo-secondary-h3 text-[#294A37] m-0">{domain.title}</h3>
            </div>
          </div>

          <p className="text-base sm:text-[17px] text-[#483A33] leading-relaxed m-0">
            {domain.description}
          </p>

          <div className="rounded-2xl bg-[#FFFEFA]/90 border border-[#E5DBCC] p-4 sm:p-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#426B50] mb-2.5">
              Illustrative Learning Activities
            </p>
            <div className="flex flex-wrap gap-2">
              {domain.activities.map((act) => (
                <span
                  key={act}
                  className="px-3.5 py-1.5 rounded-full text-sm font-bold border border-[#E5DBCC] bg-[#FFF9EF] text-[#294A37]"
                >
                  {act}
                </span>
              ))}
            </div>
          </div>

          <p className="text-sm font-semibold text-[#483A33] bg-[#FFFEFA]/70 rounded-xl px-4 py-3 border border-[#E5DBCC]/80 m-0">
            <strong className="text-[#294A37]">Parent Note: </strong>
            {domain.parentNote}
          </p>
        </div>
      </div>
    </div>
  );
}
