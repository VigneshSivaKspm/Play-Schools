import React from 'react';
import SectionHeading from '../components/SectionHeading';
import ActivityExplorer from '../components/ActivityExplorer';

export default function LearningActivityExplorer() {
  return (
    <section
      id="activity-explorer"
      aria-labelledby="activity-explorer-heading"
      className="leo-section-pad bg-[#F8F1E4]"
    >
      <div className="leo-container space-y-9" data-aos="fade-up">
        <SectionHeading
          id="activity-explorer-heading"
          label="05 / LITTLE HANDS, BIG IDEAS"
          title="Small Activities. Wonderful Possibilities."
          description="What Shall We Discover Today? Preview six gentle interactive learning modes—colours, shapes, playful counting, nature cards, story sequencing and feelings."
        />

        <ActivityExplorer />
      </div>
    </section>
  );
}
