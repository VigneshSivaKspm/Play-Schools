import React from 'react';
import SectionHeading from '../components/SectionHeading';
import ProgrammeFinder from '../components/ProgrammeFinder';
import IllustratedFlower from '../components/IllustratedFlower';

export default function LearningProgrammeFinder({ onOpenProgramme }) {
  return (
    <section
      id="programme-finder"
      aria-labelledby="programme-finder-heading"
      className="leo-section-pad bg-[#FFF9EF] relative"
    >
      <div className="leo-container space-y-8" data-aos="fade-up">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <SectionHeading
            id="programme-finder-heading"
            label="Every Little Beginning Is Different"
            title="Find a Learning Stage to Explore."
            description="Explore illustrative early childhood programmes designed around different age groups, learning experiences and family preferences."
          />
          <div className="hidden md:flex items-center gap-2 shrink-0 pb-2">
            <IllustratedFlower className="w-10 h-10" petalColor="#FFE397" centerColor="#A64F2B" />
            <IllustratedFlower className="w-8 h-8" petalColor="#F5B28A" centerColor="#294A37" />
          </div>
        </div>

        <ProgrammeFinder onOpenProgramme={onOpenProgramme} />
      </div>
    </section>
  );
}
