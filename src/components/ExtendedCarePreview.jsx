import React, { useState } from 'react';
import { Clock, CheckCircle2 } from 'lucide-react';
import {
  EXTENDED_CARE_FORMATS,
  EXTENDED_CARE_AREAS,
  EXTENDED_CARE_NOTICE,
} from '../data/extendedCareFormats';
import DemoNotice from './DemoNotice';
import OrganicPhotoFrame from './OrganicPhotoFrame';

export default function ExtendedCarePreview() {
  const [selectedId, setSelectedId] = useState(EXTENDED_CARE_FORMATS[0].id);
  const current =
    EXTENDED_CARE_FORMATS.find((f) => f.id === selectedId) || EXTENDED_CARE_FORMATS[0];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5">
          <OrganicPhotoFrame
            src="/assets/images/programmes/daycare.svg"
            alt="Representative illustration of a calm cosy extended care reading and rest space"
            shape="soft-arch"
            caption="Calm Reading & Rest Concept"
          />
        </div>

        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Extended care formats">
            {EXTENDED_CARE_FORMATS.map((fmt) => {
              const isSelected = fmt.id === selectedId;
              return (
                <button
                  key={fmt.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(fmt.id)}
                  className={`px-4 py-2.5 rounded-full text-sm font-bold border-2 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#294A37] text-[#FFF9EF] border-[#294A37]'
                      : 'bg-[#FFFEFA] text-[#294A37] border-[#E9BAC3] hover:bg-[#FAE3E7]'
                  }`}
                >
                  {fmt.title}
                </button>
              );
            })}
          </div>

          <div
            className="rounded-[28px] p-6 sm:p-7 border-2 border-[#E9BAC3] space-y-4"
            style={{ backgroundColor: current.bg }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-heading font-bold text-2xl text-[#294A37] m-0">
                {current.title}
              </h3>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFFEFA] text-xs font-extrabold text-[#984B60]">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                Sample Hours: {current.hours}
              </span>
            </div>
            <p className="text-base text-[#483A33] leading-relaxed m-0">
              {current.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {current.highlights.map((h) => (
                <span
                  key={h}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFEFA] text-xs font-bold text-[#294A37]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#426B50]" aria-hidden="true" />
                  {h}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[24px] bg-[#FFFEFA] border border-[#E5DBCC] p-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#984B60] mb-3">
              Eight Extended Care Information Areas
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm font-semibold text-[#483A33]">
              {EXTENDED_CARE_AREAS.map((area) => (
                <div key={area} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#984B60] shrink-0" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <DemoNotice>{EXTENDED_CARE_NOTICE}</DemoNotice>
    </div>
  );
}
