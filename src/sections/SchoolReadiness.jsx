import React from 'react';
import SectionHeading from '../components/SectionHeading';
import SchoolReadinessPathway from '../components/SchoolReadinessPathway';

export default function SchoolReadiness() {
  return (
    <section
      id="school-readiness"
      aria-labelledby="school-readiness-heading"
      className="leo-section-pad bg-[#FFF9EF]"
    >
      <div className="leo-container space-y-9" data-aos="fade-up">
        <SectionHeading
          id="school-readiness-heading"
          label="20 / LITTLE STEPS TOWARDS NEW BEGINNINGS"
          title="Growing Confidence, One Experience at a Time."
          description="School readiness can involve many different experiences, including communication, participation, familiarity with routines, emotional comfort and emerging independence."
        />

        <SchoolReadinessPathway />
      </div>
    </section>
  );
}
