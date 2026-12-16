import React, { useState } from 'react';
import { CELEBRATIONS, CELEBRATIONS_NOTICE } from '../data/celebrations';
import SectionHeading from '../components/SectionHeading';
import CelebrationCard from '../components/CelebrationCard';
import InformationDialog from '../components/InformationDialog';
import DemoNotice from '../components/DemoNotice';

export default function Celebrations() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  return (
    <section
      id="celebrations"
      aria-labelledby="celebrations-heading"
      className="leo-section-pad bg-[#F8F1E4]"
    >
      <div className="leo-container space-y-9">
        <SectionHeading
          id="celebrations-heading"
          label="21 / CELEBRATING LITTLE MOMENTS"
          title="Every Season Brings Something Wonderful."
          description="Explore ten fictional preschool celebration concepts—honouring colour, stories, nature, music, harvest traditions and joyful community moments."
          handwrittenNote="Days to Remember"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {CELEBRATIONS.map((ev, idx) => (
            <CelebrationCard
              key={ev.id}
              event={ev}
              index={idx}
              onOpen={setSelectedEvent}
            />
          ))}
        </div>

        <DemoNotice>{CELEBRATIONS_NOTICE}</DemoNotice>
      </div>

      <InformationDialog
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent?.title || ''}
        subtitle={
          selectedEvent
            ? `Illustrative Celebration ${selectedEvent.number} • ${selectedEvent.season}`
            : ''
        }
      >
        {selectedEvent && (
          <div className="space-y-4">
            <div
              className="rounded-2xl p-5 border border-[#E5DBCC]"
              style={{ backgroundColor: selectedEvent.bg }}
            >
              <p className="text-base font-bold text-[#294A37] m-0">
                {selectedEvent.description}
              </p>
            </div>
            <p className="text-[15px] text-[#483A33] leading-relaxed m-0">
              {selectedEvent.details}
            </p>
            <DemoNotice>{CELEBRATIONS_NOTICE}</DemoNotice>
          </div>
        )}
      </InformationDialog>
    </section>
  );
}
