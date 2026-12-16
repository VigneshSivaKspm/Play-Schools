import React from 'react';
import SectionHeading from '../components/SectionHeading';
import GrowingTogetherTree from '../components/GrowingTogetherTree';

export default function WhyChooseLEO() {
  return (
    <section
      id="why-leo"
      aria-labelledby="why-leo-heading"
      className="leo-section-pad bg-[#FFF9EF]"
    >
      <div className="leo-container space-y-10" data-aos="fade-up">
        <SectionHeading
          id="why-leo-heading"
          label="24 / THE LITTLE THINGS THAT MATTER"
          title="Because Childhood Deserves Thoughtful Beginnings."
          description="Explore ten illustrative pillars represented along The Growing Together Tree—highlighting play, relationships, emotional comfort and responsible care."
        />

        <GrowingTogetherTree />
      </div>
    </section>
  );
}
