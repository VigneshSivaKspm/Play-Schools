import React from 'react';
import {
  MONTESSORI_ACTIVITIES,
  MONTESSORI_NOTICE,
} from '../data/montessoriActivities';
import SectionHeading from '../components/SectionHeading';
import OrganicPhotoFrame from '../components/OrganicPhotoFrame';
import DemoNotice from '../components/DemoNotice';

export default function MontessoriInspiredLearning() {
  return (
    <section
      id="montessori-inspired"
      aria-labelledby="montessori-heading"
      className="leo-section-pad bg-[#FFF9EF]"
    >
      <div className="leo-container space-y-9">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5" data-aos="fade-up">
            <OrganicPhotoFrame
              src="/assets/images/montessori-inspired/wooden-shelves.svg"
              alt="Representative illustration of child-height birch wooden shelves with Montessori-inspired sorting trays"
              shape="arch"
              caption="Organised wooden materials within gentle reach"
            />
          </div>

          <div className="lg:col-span-7 space-y-6" data-aos="fade-up" data-aos-delay="80">
            <SectionHeading
              id="montessori-heading"
              label="06 / MEANINGFUL HANDS-ON EXPERIENCES"
              title="Discovering Through Real Experiences."
              description="Hands-on early learning can provide children with opportunities to explore materials, practise simple everyday tasks and develop familiarity with their surroundings."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MONTESSORI_ACTIVITIES.map((item) => (
                <article
                  key={item.id}
                  className="rounded-[24px] p-5 border border-[#E5DBCC]"
                  style={{ backgroundColor: item.bg }}
                >
                  <span
                    className="inline-block px-3 py-0.5 rounded-full bg-[#FFFEFA] text-[11px] font-extrabold uppercase tracking-wider mb-2"
                    style={{ color: item.textColor }}
                  >
                    {item.badge}
                  </span>
                  <h3 className="font-heading font-bold text-xl text-[#294A37] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#483A33] leading-relaxed m-0">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <DemoNotice>{MONTESSORI_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
