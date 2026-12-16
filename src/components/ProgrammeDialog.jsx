import React from 'react';
import { ArrowRight, Clock, Sparkles } from 'lucide-react';
import InformationDialog from './InformationDialog';
import DemoNotice from './DemoNotice';
import ImageWithFallback from './ImageWithFallback';
import { DAILY_ROUTINES } from '../data/dailyRoutines';

export default function ProgrammeDialog({ programme, onClose, onPreviewAdmission }) {
  if (!programme) return null;
  const routinePreview = DAILY_ROUTINES[programme.routineId] || DAILY_ROUTINES['half-day'];

  return (
    <InformationDialog
      isOpen={Boolean(programme)}
      onClose={onClose}
      title={programme.name}
      subtitle={`Stage ${programme.number} • Illustrative Age ${programme.ageRange}`}
      maxWidth="max-w-3xl"
    >
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-5 rounded-3xl overflow-hidden border border-[#E5DBCC] aspect-[4/3] bg-[#F8F1E4]">
            <ImageWithFallback
              src={programme.image}
              alt={programme.alt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-7 space-y-3">
            <div className="flex flex-wrap gap-2">
              <span
                className="px-3 py-1 rounded-full text-xs font-extrabold"
                style={{ backgroundColor: programme.bgColor, color: programme.textColor }}
              >
                {programme.ageRange}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#F8F1E4] text-[#483A33]">
                <Clock className="w-3.5 h-3.5 text-[#426B50]" />
                {programme.duration}
              </span>
            </div>
            <p className="text-[15px] text-[#483A33] leading-relaxed">
              {programme.overview}
            </p>
            <div className="rounded-2xl bg-[#FFF9EF] border border-[#E5DBCC] p-3.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#426B50] mb-1">
                Learning Philosophy
              </p>
              <p className="text-sm text-[#483A33] m-0">{programme.philosophy}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-[#F8F1E4]/70 border border-[#E5DBCC] p-4">
            <h4 className="text-sm font-extrabold text-[#294A37] mb-2.5 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#A64F2B]" />
              Illustrative Activities
            </h4>
            <ul className="space-y-1.5 text-sm text-[#483A33] list-none p-0 m-0">
              {programme.activities.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#426B50] mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#F8F1E4]/70 border border-[#E5DBCC] p-4">
            <h4 className="text-sm font-extrabold text-[#294A37] mb-2.5">
              Illustrative Daily Rhythm Concepts
            </h4>
            <ul className="space-y-2 text-sm text-[#483A33] list-none p-0 m-0">
              {routinePreview.slice(0, 5).map((step) => (
                <li key={step.time + step.activity} className="flex items-start gap-2">
                  <span className="text-xs font-extrabold text-[#426B50] min-w-[64px] pt-0.5">
                    {step.time}
                  </span>
                  <span>{step.activity}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <DemoNotice>{programme.disclaimer}</DemoNotice>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <a
            href="#admission-journey"
            onClick={onClose}
            className="text-sm font-bold text-[#426B50] hover:underline underline-offset-4"
          >
            Read Admission Verification Guide
          </a>
          <button
            type="button"
            onClick={() => {
              onClose();
              onPreviewAdmission(programme.name);
            }}
            className="btn-leo-primary"
          >
            <span>Preview Admission Enquiry</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </InformationDialog>
  );
}
