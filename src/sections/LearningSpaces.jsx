import React, { useState } from 'react';
import {
  LEARNING_SPACES,
  FLOOR_PLAN_LOCATIONS,
  FLOOR_PLAN_NOTICE,
} from '../data/learningSpaces';
import SectionHeading from '../components/SectionHeading';
import ConceptualFloorPlan from '../components/ConceptualFloorPlan';
import LearningSpaceViewer from '../components/LearningSpaceViewer';
import DemoNotice from '../components/DemoNotice';

export default function LearningSpaces() {
  const [selectedSpaceId, setSelectedSpaceId] = useState(FLOOR_PLAN_LOCATIONS[0].id);
  const currentSpace =
    FLOOR_PLAN_LOCATIONS.find((s) => s.id === selectedSpaceId) ||
    FLOOR_PLAN_LOCATIONS[0];

  return (
    <section
      id="learning-spaces"
      aria-labelledby="learning-spaces-heading"
      className="leo-section-pad bg-[#FFF9EF]"
    >
      <div className="leo-container space-y-10" data-aos="fade-up">
        <SectionHeading
          id="learning-spaces-heading"
          label="14 / SPACES THAT INVITE CURIOSITY"
          title="Little Spaces for Big Imaginations."
          description="Explore our conceptual preschool layout and twelve illustrative child-friendly learning spaces designed around calm organisation, daylight and everyday wonder."
          handwrittenNote="Explore Our Little World"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-7 space-y-6">
            <ConceptualFloorPlan
              locations={FLOOR_PLAN_LOCATIONS}
              activeId={selectedSpaceId}
              onSelect={setSelectedSpaceId}
            />

            {/* 12 Illustrative Spaces Directory */}
            <div className="rounded-[28px] bg-[#F8F1E4] border border-[#E5DBCC] p-5 sm:p-6">
              <h3 className="font-heading font-bold text-xl text-[#294A37] mb-4">
                Twelve Conceptual Learning Spaces
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {LEARNING_SPACES.map((sp) => (
                  <div
                    key={sp.id}
                    className="rounded-2xl bg-[#FFFEFA] border border-[#E5DBCC] p-3.5"
                  >
                    <p className="text-xs font-extrabold text-[#426B50] m-0">
                      {sp.number} — {sp.title}
                    </p>
                    <p className="text-xs text-[#483A33] mt-1 m-0">{sp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <LearningSpaceViewer space={currentSpace} />
          </div>
        </div>

        <DemoNotice>{FLOOR_PLAN_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
