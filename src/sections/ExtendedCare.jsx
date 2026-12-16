import React from 'react';
import SectionHeading from '../components/SectionHeading';
import ExtendedCarePreview from '../components/ExtendedCarePreview';

export default function ExtendedCare() {
  return (
    <section
      id="extended-care"
      aria-labelledby="extended-care-heading"
      className="leo-section-pad bg-[#FAE3E7]/65"
    >
      <div className="leo-container space-y-9" data-aos="fade-up">
        <SectionHeading
          id="extended-care-heading"
          label="18 / A LITTLE MORE TIME TO EXPLORE"
          title="Flexible Care Concepts for Different Family Routines."
          description="Some families may wish to explore extended care arrangements that provide appropriate supervision, familiar routines, play, meals and rest."
        />

        <ExtendedCarePreview />
      </div>
    </section>
  );
}
