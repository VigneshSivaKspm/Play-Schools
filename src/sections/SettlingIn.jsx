import React from 'react';
import {
  SETTLING_IN_PRINCIPLES,
  SETTLING_IN_PANEL_NOTE,
} from '../data/settlingInPrinciples';
import SectionHeading from '../components/SectionHeading';
import SettlingInJourney from '../components/SettlingInJourney';
import OrganicPhotoFrame from '../components/OrganicPhotoFrame';

export default function SettlingIn() {
  return (
    <section
      id="settling-in"
      aria-labelledby="settling-in-heading"
      className="leo-section-pad bg-[#FAE3E7]"
    >
      <div className="leo-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5" data-aos="fade-up">
            <SectionHeading
              id="settling-in-heading"
              label="13 / EVERY CHILD NEEDS THEIR OWN TIME"
              title="A New Place Can Become a Familiar Place."
              description="Starting preschool can bring different feelings for children and families. A thoughtful transition may involve familiar routines, supportive relationships and communication between caregivers and educators."
              handwrittenNote="Little Beginnings, Gentle Transitions"
            />
            <OrganicPhotoFrame
              src="/assets/images/programmes/toddler-discovery.svg"
              alt="Representative illustration of gentle caregiver-and-toddler familiarisation play"
              shape="arch"
            />
          </div>

          <div className="lg:col-span-7 space-y-6" data-aos="fade-up" data-aos-delay="80">
            <SettlingInJourney principles={SETTLING_IN_PRINCIPLES} />

            <div className="rounded-[26px] bg-[#FFFEFA] border-2 border-[#E9BAC3] p-6 shadow-xs">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#984B60] mb-1.5">
                A Reassuring Note for Families
              </p>
              <p className="text-base sm:text-[17px] font-bold text-[#294A37] leading-relaxed m-0">
                {SETTLING_IN_PANEL_NOTE}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
