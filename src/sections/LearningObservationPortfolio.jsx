import React from 'react';
import SectionHeading from '../components/SectionHeading';
import LearningScrapbook from '../components/LearningScrapbook';

export default function LearningObservationPortfolio() {
  return (
    <section
      id="learning-scrapbook"
      aria-labelledby="scrapbook-heading"
      className="leo-section-pad bg-[#FFF9EF]"
    >
      <div className="leo-container space-y-10" data-aos="fade-up">
        <SectionHeading
          id="scrapbook-heading"
          label="17 / CELEBRATING EVERYDAY DISCOVERY"
          title="Not Every Learning Moment Needs a Score."
          description="Educators may observe children's interests, interactions and participation to understand how learning experiences can be supported. Individual observations should be interpreted thoughtfully and in context."
          handwrittenNote="Little Moments, Meaningful Learning"
        />

        <LearningScrapbook />
      </div>
    </section>
  );
}
