import React from 'react';
import { PERSPECTIVES_INTRO } from '../data/parentPerspectives';
import SectionHeading from '../components/SectionHeading';
import ParentPerspectiveCarousel from '../components/ParentPerspectiveCarousel';
import DemoNotice from '../components/DemoNotice';

export default function ParentPerspectives() {
  return (
    <section
      id="parent-perspectives"
      aria-labelledby="perspectives-heading"
      className="leo-section-pad bg-[#F8F1E4]"
    >
      <div className="leo-container space-y-9" data-aos="fade-up">
        <SectionHeading
          id="perspectives-heading"
          label="27 / WHAT FAMILIES MAY VALUE"
          title="Big Feelings About Little Beginnings."
          description={PERSPECTIVES_INTRO}
        />

        <ParentPerspectiveCarousel />

        <DemoNotice>
          Every perspective shown above is fictional demonstration content created to illustrate common priorities families express when exploring early childhood education.
        </DemoNotice>
      </div>
    </section>
  );
}
