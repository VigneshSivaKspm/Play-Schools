import React from 'react';
import OrganicPhotoFrame from './OrganicPhotoFrame';

export default function LearningSpaceViewer({ space }) {
  if (!space) return null;

  return (
    <div
      className="rounded-[30px] border-2 border-[#E5DBCC] p-6 sm:p-7 shadow-sm space-y-5"
      style={{ backgroundColor: space.color + '45' }}
    >
      <OrganicPhotoFrame
        src={space.image}
        alt={space.alt}
        shape="soft-arch"
        caption={`${space.title} — Fictional Learning Space Illustration`}
      />

      <div className="space-y-3">
        <div>
          <span
            className="inline-block px-3 py-1 rounded-full bg-[#FFFEFA] text-xs font-extrabold mb-2"
            style={{ color: space.textColor }}
          >
            Conceptual Space Detail
          </span>
          <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#294A37] m-0">
            {space.title}
          </h3>
        </div>
        <p className="text-[15px] text-[#483A33] leading-relaxed m-0">
          {space.description}
        </p>

        <div className="rounded-2xl bg-[#FFFEFA] border border-[#E5DBCC] p-4">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#426B50] mb-2">
            Illustrative Activities
          </p>
          <div className="flex flex-wrap gap-2">
            {space.activities.map((act) => (
              <span
                key={act}
                className="px-3 py-1 rounded-full bg-[#FFF9EF] border border-[#E5DBCC] text-xs font-bold text-[#294A37]"
              >
                {act}
              </span>
            ))}
          </div>
        </div>

        <p className="text-sm font-semibold text-[#294A37] m-0">
          <strong>Educational Purpose: </strong>
          {space.purpose}
        </p>
      </div>
    </div>
  );
}
