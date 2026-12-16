import React from 'react';
import { PARENT_PARTNERSHIP_AREAS } from '../data/parentPartnership';
import SectionHeading from '../components/SectionHeading';
import OrganicPhotoFrame from '../components/OrganicPhotoFrame';

export default function ParentPartnership() {
  return (
    <section
      id="parent-partnership"
      aria-labelledby="parent-partnership-heading"
      className="leo-section-pad bg-[#DCECC3]/70"
    >
      <div className="leo-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5" data-aos="fade-right">
            <OrganicPhotoFrame
              src="/assets/images/gallery/gal-21.svg"
              alt="Representative storybook illustration of a warm parent-and-educator discussion"
              shape="arch"
              caption="Respectful family-educator conversation"
            />
          </div>

          <div className="lg:col-span-7 space-y-6" data-aos="fade-left">
            <SectionHeading
              id="parent-partnership-heading"
              label="16 / GROWING TOGETHER"
              title="Little Learners. One Supportive Community."
              description="Communication between families and educators can support a shared understanding of children's experiences, interests, routines and individual needs."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PARENT_PARTNERSHIP_AREAS.map((area) => (
                <article
                  key={area.id}
                  className="rounded-2xl bg-[#FFFEFA] border border-[#C6DDB0] p-4 sm:p-5 space-y-1.5"
                >
                  <span
                    className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold"
                    style={{ backgroundColor: area.bg, color: area.accent }}
                  >
                    {area.number}
                  </span>
                  <h3 className="font-heading font-bold text-lg text-[#294A37] m-0">
                    {area.title}
                  </h3>
                  <p className="text-sm text-[#483A33] leading-relaxed m-0">
                    {area.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
