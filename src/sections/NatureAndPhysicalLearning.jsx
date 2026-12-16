import React from 'react';
import { Sprout, Hand, Footprints } from 'lucide-react';
import {
  NATURE_SENSORY_PHYSICAL,
  NATURE_SAFETY_NOTICE,
} from '../data/natureActivities';
import SectionHeading from '../components/SectionHeading';
import OrganicPhotoFrame from '../components/OrganicPhotoFrame';
import DemoNotice from '../components/DemoNotice';

export default function NatureAndPhysicalLearning() {
  const cards = [
    { key: 'nature', data: NATURE_SENSORY_PHYSICAL.nature, icon: Sprout },
    { key: 'sensory', data: NATURE_SENSORY_PHYSICAL.sensory, icon: Hand },
    { key: 'physical', data: NATURE_SENSORY_PHYSICAL.physical, icon: Footprints },
  ];

  return (
    <section
      id="nature-physical"
      aria-labelledby="nature-physical-heading"
      className="leo-section-pad bg-[#EAF4DA]/75"
    >
      <div className="leo-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6" data-aos="fade-up">
            <SectionHeading
              id="nature-physical-heading"
              label="10 / THE WONDER OF THE EVERYDAY WORLD"
              title="Outside the Classroom, Discovery Continues."
              description="Sunshine, fresh air, garden herbs, gentle sensory trays and joyful movement circles help children connect warmly with the living world around them."
            />
          </div>
          <div className="lg:col-span-6" data-aos="fade-up" data-aos-delay="80">
            <OrganicPhotoFrame
              src="/assets/images/nature/outdoor-garden.svg"
              alt="Representative illustration of a sunlit preschool discovery garden with raised herb beds and stepping stones"
              shape="soft-arch"
              caption="Supervised outdoor garden exploration"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cards.map(({ key, data, icon: Icon }) => (
            <article
              key={key}
              data-aos="fade-up"
              className="rounded-[28px] border border-[#E5DBCC] p-6 sm:p-7 shadow-xs space-y-4"
              style={{ backgroundColor: '#FFFEFA' }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="inline-flex items-center justify-center w-12 h-12 rounded-2xl"
                  style={{ backgroundColor: data.bg, color: data.accent }}
                >
                  <Icon className="w-6 h-6" strokeWidth={1.85} aria-hidden="true" />
                </span>
                <div>
                  <p
                    className="text-xs font-extrabold uppercase tracking-wider m-0"
                    style={{ color: data.accent }}
                  >
                    {data.subtitle}
                  </p>
                  <h3 className="font-heading font-bold text-2xl text-[#294A37] m-0">
                    {data.title}
                  </h3>
                </div>
              </div>

              <ul className="space-y-2 text-sm sm:text-[15px] text-[#483A33] list-none p-0 m-0">
                {data.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="w-2 h-2 rounded-full mt-2 shrink-0"
                      style={{ backgroundColor: data.accent }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <DemoNotice>{NATURE_SAFETY_NOTICE}</DemoNotice>
      </div>
    </section>
  );
}
