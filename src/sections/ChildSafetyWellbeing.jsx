import React from 'react';
import { SAFETY_PRINCIPLES, SAFETY_NOTICE } from '../data/safetyPrinciples';
import SectionHeading from '../components/SectionHeading';
import SafetyInformation from '../components/SafetyInformation';
import DemoNotice from '../components/DemoNotice';
import OrganicPhotoFrame from '../components/OrganicPhotoFrame';

export default function ChildSafetyWellbeing() {
  return (
    <section
      id="safety-wellbeing"
      aria-labelledby="safety-heading"
      className="leo-section-pad bg-[#294A37] text-[#FFF9EF]"
    >
      <div className="leo-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7" data-aos="fade-up">
            <SectionHeading
              id="safety-heading"
              dark
              label="12 / CARE IN EVERY DETAIL"
              title="Thoughtful Care Begins With Everyday Responsibility."
              description="Families exploring early childhood education may wish to understand how a real preschool approaches safeguarding, supervision, hygiene, communication and emergency preparedness."
            />
          </div>
          <div className="lg:col-span-5" data-aos="fade-up" data-aos-delay="80">
            <OrganicPhotoFrame
              src="/assets/images/safety/safety-classroom.svg"
              alt="Representative illustration of supervised classroom interaction in a calm, child-friendly space"
              shape="soft-arch"
            />
          </div>
        </div>

        <SafetyInformation items={SAFETY_PRINCIPLES} />

        <DemoNotice dark>{SAFETY_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
