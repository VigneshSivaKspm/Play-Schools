import React from 'react';
import SectionHeading from '../components/SectionHeading';
import DailyRoutineTimeline from '../components/DailyRoutineTimeline';

export default function DailyRoutine() {
  return (
    <section
      id="daily-routine"
      aria-labelledby="daily-routine-heading"
      className="leo-section-pad bg-[#FFF9EF]"
    >
      <div className="leo-container space-y-9" data-aos="fade-up">
        <SectionHeading
          id="daily-routine-heading"
          label="11 / FAMILIAR ROUTINES, NEW DISCOVERIES"
          title="From a Happy Hello to a Warm Goodbye."
          description="Predictable routines can help children become familiar with their learning environment while allowing flexibility for individual needs."
          handwrittenNote="A Day Full of Little Moments"
        />

        <DailyRoutineTimeline />
      </div>
    </section>
  );
}
