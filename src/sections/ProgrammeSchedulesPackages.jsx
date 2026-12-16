import React from 'react';
import { PROGRAMME_PACKAGES, PRICING_DISCLAIMER } from '../data/packages';
import SectionHeading from '../components/SectionHeading';
import ProgrammeSchedule from '../components/ProgrammeSchedule';
import ProgrammePackage from '../components/ProgrammePackage';
import DemoNotice from '../components/DemoNotice';

export default function ProgrammeSchedulesPackages({ onSelectPackagePreference }) {
  return (
    <section
      id="schedules-packages"
      aria-labelledby="schedules-packages-heading"
      className="leo-section-pad bg-[#FFF9EF]"
    >
      <div className="leo-container space-y-10">
        <SectionHeading
          id="schedules-packages-heading"
          label="22 / EXPLORE LEARNING OPTIONS"
          title="Different Little Journeys. Different Family Needs."
          description="Transparently review illustrative weekly schedules and sample programme packages created for demonstration purposes."
        />

        <ProgrammeSchedule />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROGRAMME_PACKAGES.map((pkg, idx) => (
            <ProgrammePackage
              key={pkg.id}
              pkg={pkg}
              index={idx}
              onSelectPackage={(selected) =>
                onSelectPackagePreference(selected.programmeName)
              }
            />
          ))}
        </div>

        <DemoNotice>{PRICING_DISCLAIMER}</DemoNotice>
      </div>
    </section>
  );
}
