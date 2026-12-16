import React, { useState } from 'react';
import { PROGRAMMES } from '../data/programmes';
import { PROGRAMME_CATEGORIES } from '../data/programmeCategories';
import SectionHeading from '../components/SectionHeading';
import CategoryTabs from '../components/CategoryTabs';
import ProgrammeCard from '../components/ProgrammeCard';
import DemoNotice from '../components/DemoNotice';

export default function LearningProgrammes({ onOpenProgramme }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleProgrammes =
    activeCategory === 'all'
      ? PROGRAMMES
      : PROGRAMMES.filter((p) => p.category === activeCategory);

  return (
    <section
      id="programmes"
      aria-labelledby="programmes-heading"
      className="leo-section-pad bg-[#F8F1E4]"
    >
      <div className="leo-container space-y-9">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            id="programmes-heading"
            label="01 / LITTLE LEARNING JOURNEYS"
            title="Growing Through Every Beautiful Stage."
            description="Explore early childhood learning programme concepts designed around curiosity, creativity, communication, meaningful play and growing independence."
          />
          <div className="shrink-0">
            <CategoryTabs
              items={PROGRAMME_CATEGORIES}
              activeId={activeCategory}
              onChange={setActiveCategory}
              ariaLabel="Filter learning programmes by stage"
            />
          </div>
        </div>

        <div className="space-y-7">
          {visibleProgrammes.map((programme, idx) => (
            <ProgrammeCard
              key={programme.id}
              programme={programme}
              index={idx}
              onExplore={onOpenProgramme}
            />
          ))}
        </div>

        <DemoNotice>
          All age ranges, programme descriptions, session durations and learning arrangements are illustrative. They are not official admission requirements, developmental assessments or confirmed programme offerings.
        </DemoNotice>
      </div>
    </section>
  );
}
