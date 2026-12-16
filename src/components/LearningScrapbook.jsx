import React from 'react';
import { FICTIONAL_OBSERVATIONS, OBSERVATION_NOTICE } from '../data/fictionalObservations';
import ObservationExample from './ObservationExample';
import DemoNotice from './DemoNotice';

export default function LearningScrapbook() {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {FICTIONAL_OBSERVATIONS.map((item, idx) => (
          <ObservationExample key={item.id} item={item} index={idx} />
        ))}
      </div>
      <DemoNotice>{OBSERVATION_NOTICE}</DemoNotice>
    </div>
  );
}
