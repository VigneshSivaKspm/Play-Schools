import React from 'react';
import SectionHeading from '../components/SectionHeading';
import EverydayCareInformation from '../components/EverydayCareInformation';

export default function MealsHygieneAndCare() {
  return (
    <section
      id="meals-hygiene"
      aria-labelledby="meals-hygiene-heading"
      className="leo-section-pad bg-[#F8F1E4]"
    >
      <div className="leo-container space-y-9" data-aos="fade-up">
        <SectionHeading
          id="meals-hygiene-heading"
          label="19 / LITTLE EVERYDAY HABITS"
          title="Thoughtful Routines for Everyday Comfort."
          description="Exploring illustrative food categories, supervised hygiene practices and calm rest considerations for young learners."
        />

        <EverydayCareInformation />
      </div>
    </section>
  );
}
