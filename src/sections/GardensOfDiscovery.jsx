import React, { useState } from 'react';
import { LEARNING_DOMAINS } from '../data/learningDomains';
import SectionHeading from '../components/SectionHeading';
import LearningGarden from '../components/LearningGarden';
import LearningDomainViewer from '../components/LearningDomainViewer';
import DemoNotice from '../components/DemoNotice';

export default function GardensOfDiscovery() {
  const [activeDomainId, setActiveDomainId] = useState(LEARNING_DOMAINS[0].id);
  const currentDomain =
    LEARNING_DOMAINS.find((d) => d.id === activeDomainId) || LEARNING_DOMAINS[0];

  return (
    <section
      id="gardens-of-discovery"
      aria-labelledby="gardens-heading"
      className="leo-section-pad bg-[#FFF9EF]"
    >
      <div className="leo-container space-y-9" data-aos="fade-up">
        <SectionHeading
          id="gardens-heading"
          label="04 / EVERY DISCOVERY IS A LITTLE ADVENTURE"
          title="Eight Wonderful Ways to Explore the World."
          description="Step inside The Little Learning Garden—eight illustrative early learning domains celebrating communication, curiosity, movement, nature and everyday confidence."
          handwrittenNote="The Little Learning Garden"
        />

        <LearningGarden
          domains={LEARNING_DOMAINS}
          activeId={activeDomainId}
          onSelect={setActiveDomainId}
        />

        <LearningDomainViewer domain={currentDomain} />

        <DemoNotice>
          All learning domains and activities are illustrative early childhood examples. LEO Play School does not implement child developmental tracking or learning scores.
        </DemoNotice>
      </div>
    </section>
  );
}
