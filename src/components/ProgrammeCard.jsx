import React from 'react';
import { ArrowRight, Clock, Sparkles } from 'lucide-react';
import OrganicPhotoFrame from './OrganicPhotoFrame';
import StorybookLabel from './StorybookLabel';

export default function ProgrammeCard({ programme, index, onExplore }) {
  const isReversed = index % 2 === 1;

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={Math.min((index % 3) * 70, 210)}
      className="organic-programme-panel overflow-hidden p-5 sm:p-8 lg:p-10"
      style={{
        backgroundColor: programme.bgColor,
        borderColor: programme.borderColor,
      }}
    >
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center ${
          isReversed ? 'lg:[&>*:first-child]:order-2' : ''
        }`}
      >
        {/* Photo Column */}
        <div className="lg:col-span-5">
          <OrganicPhotoFrame
            src={programme.image}
            alt={programme.alt}
            shape={index % 3 === 0 ? 'arch' : index % 3 === 1 ? 'soft-arch' : 'rounded'}
            caption={`${programme.shortName} • Illustrative Stage ${programme.number}`}
          />
        </div>

        {/* Details Column */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <StorybookLabel bg="#FFFEFA" text={programme.textColor}>
              Stage {programme.number}
            </StorybookLabel>
            <StorybookLabel bg={programme.accentColor} text="#294A37">
              Illustrative Age: {programme.ageRange}
            </StorybookLabel>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFEFA]/85 text-xs font-bold text-[#483A33]">
              <Clock className="w-3.5 h-3.5 text-[#426B50]" aria-hidden="true" />
              Sample Duration: {programme.duration}
            </span>
          </div>

          <div>
            <h3 className="leo-programme-title text-[#294A37] mb-2">
              {programme.name}
            </h3>
            <p className="text-base sm:text-[17px] text-[#483A33] leading-relaxed">
              {programme.overview}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div className="rounded-2xl bg-[#FFFEFA]/90 border border-[#E5DBCC] p-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#426B50] mb-2.5 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Illustrative Activities
              </h4>
              <ul className="space-y-1.5 text-sm text-[#483A33] list-none p-0 m-0">
                {programme.activities.slice(0, 5).map((act) => (
                  <li key={act} className="flex items-start gap-2">
                    <span
                      className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                      style={{ backgroundColor: programme.textColor }}
                      aria-hidden="true"
                    />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#FFFEFA]/90 border border-[#E5DBCC] p-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#426B50] mb-2.5">
                Learning Focus
              </h4>
              <ul className="space-y-1.5 text-sm text-[#483A33] list-none p-0 m-0">
                {programme.learningFocus.map((focus) => (
                  <li key={focus} className="flex items-start gap-2">
                    <span
                      className="w-1.5 h-1.5 rounded-full mt-2 shrink-0 bg-[#426B50]"
                      aria-hidden="true"
                    />
                    <span>{focus}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <button
              type="button"
              onClick={() => onExplore(programme)}
              className="btn-leo-primary"
            >
              <span>Explore {programme.shortName}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="font-handwritten text-base sm:text-lg text-[#6F625A]">
              {programme.format}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
