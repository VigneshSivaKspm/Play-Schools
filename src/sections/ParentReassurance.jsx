import React from 'react';
import { REASSURANCE_PRINCIPLES, REASSURANCE_NOTICE } from '../data/reassurancePrinciples';
import SectionHeading from '../components/SectionHeading';
import ParentReassuranceItem from '../components/ParentReassuranceItem';
import DemoNotice from '../components/DemoNotice';

export default function ParentReassurance() {
  return (
    <section
      id="parent-reassurance"
      aria-labelledby="reassurance-heading"
      className="leo-section-pad bg-[#F8F1E4]"
    >
      <div className="leo-container space-y-10">
        <SectionHeading
          id="reassurance-heading"
          label="Big Care for Little Learners"
          title="A Little More Care in Every Little Moment."
          description="Choosing an early learning environment involves more than choosing activities. Parents also value caring relationships, age-appropriate experiences, thoughtful routines and responsive support."
          handwrittenNote="Along our gentle garden pathway of everyday care"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {REASSURANCE_PRINCIPLES.map((item, idx) => (
            <ParentReassuranceItem key={item.id} item={item} index={idx} />
          ))}
        </div>

        <DemoNotice>{REASSURANCE_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
