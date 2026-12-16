import React from 'react';
import { FAQS } from '../data/faqs';
import SectionHeading from '../components/SectionHeading';
import FAQAccordion from '../components/FAQAccordion';
import OrganicPhotoFrame from '../components/OrganicPhotoFrame';

export default function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="leo-section-pad bg-[#FFF9EF]"
    >
      <div className="leo-container space-y-10" data-aos="fade-up">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <SectionHeading
              id="faq-heading"
              label="30 / LITTLE QUESTIONS, HELPFUL ANSWERS"
              title="Things Parents May Want to Know."
              description="Honest, transparent answers clarifying our play-based philosophy, fictional demonstration data and real-world preschool verification."
            />

            <OrganicPhotoFrame
              src="/assets/images/hero/hero-reading.svg"
              alt="Representative storybook illustration of an educator and children reading together"
              shape="soft-arch"
              caption="Clear answers for thoughtful families"
            />
          </div>

          <div className="lg:col-span-7">
            <FAQAccordion items={FAQS} />
          </div>
        </div>
      </div>
    </section>
  );
}
