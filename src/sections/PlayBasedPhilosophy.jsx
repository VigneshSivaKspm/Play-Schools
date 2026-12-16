import React, { useState } from 'react';
import { LEARNING_PHILOSOPHY_APPROACHES } from '../data/learningPhilosophy';
import SectionHeading from '../components/SectionHeading';
import LearningPhilosophyFlower from '../components/LearningPhilosophyFlower';
import OrganicPhotoFrame from '../components/OrganicPhotoFrame';

export default function PlayBasedPhilosophy() {
  const [activeId, setActiveId] = useState(LEARNING_PHILOSOPHY_APPROACHES[0].id);
  const current =
    LEARNING_PHILOSOPHY_APPROACHES.find((a) => a.id === activeId) ||
    LEARNING_PHILOSOPHY_APPROACHES[0];

  return (
    <section
      id="play-philosophy"
      aria-labelledby="play-philosophy-heading"
      className="leo-section-pad bg-[#F8F1E4]"
    >
      <div className="leo-container space-y-10">
        <SectionHeading
          id="play-philosophy-heading"
          label="03 / LEARNING THROUGH EVERYDAY DISCOVERY"
          title="Learning Happens in Wonderful Ways."
          description="Play can provide opportunities for young children to explore ideas, communicate, practise movement, express feelings and develop relationships."
          handwrittenNote="Play Is a Little Child's Big Work"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Interactive Six-Petal Flower */}
          <div className="lg:col-span-5" data-aos="fade-up">
            <div className="rounded-[34px] bg-[#FFFEFA] border-2 border-[#E5DBCC] p-5 sm:p-7 shadow-sm">
              <LearningPhilosophyFlower
                approaches={LEARNING_PHILOSOPHY_APPROACHES}
                activeId={activeId}
                onSelect={setActiveId}
              />
              <p className="text-center font-handwritten text-lg text-[#6F625A] mt-3 mb-0">
                Select any petal or approach button to explore
              </p>
            </div>
          </div>

          {/* Accessible Buttons + Active Detail Panel */}
          <div className="lg:col-span-7 space-y-5" data-aos="fade-up" data-aos-delay="90">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {LEARNING_PHILOSOPHY_APPROACHES.map((item) => {
                const isSelected = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    aria-pressed={isSelected}
                    className={`text-left px-4 py-3 rounded-2xl border-2 font-bold text-sm transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#294A37] text-[#FFF9EF] border-[#294A37] shadow-sm'
                        : 'bg-[#FFFEFA] text-[#294A37] border-[#E5DBCC] hover:bg-[#EAF4DA]'
                    }`}
                  >
                    <span className="opacity-75 mr-1.5">{item.number}</span>
                    {item.title}
                  </button>
                );
              })}
            </div>

            <div
              className="rounded-[30px] border-2 border-[#E5DBCC] p-6 sm:p-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-center shadow-sm"
              style={{ backgroundColor: current.petalColor + '45' }}
            >
              <div className="md:col-span-5">
                <OrganicPhotoFrame
                  src={current.image}
                  alt={current.alt}
                  shape="rounded"
                />
              </div>
              <div className="md:col-span-7 space-y-2.5">
                <span
                  className="inline-block px-3 py-1 rounded-full bg-[#FFFEFA] text-xs font-extrabold"
                  style={{ color: current.textColor }}
                >
                  Approach {current.number}
                </span>
                <h3 className="font-heading font-bold text-2xl text-[#294A37] m-0">
                  {current.title}
                </h3>
                <p className="text-sm sm:text-[15px] font-semibold text-[#483A33] m-0">
                  {current.description}
                </p>
                <p className="text-sm text-[#6F625A] leading-relaxed m-0">
                  {current.detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
