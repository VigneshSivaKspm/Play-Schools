import React from 'react';
import { SCHOOL_VALUES } from '../data/learningPhilosophy';
import SectionHeading from '../components/SectionHeading';
import OrganicPhotoFrame from '../components/OrganicPhotoFrame';
import IllustratedFlower from '../components/IllustratedFlower';

export default function AboutPlaySchool() {
  return (
    <section
      id="our-story"
      aria-labelledby="our-story-heading"
      className="leo-section-pad bg-[#FFF9EF]"
    >
      <div className="leo-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
          {/* Storybook Three-Part Visual Composition */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-center" data-aos="fade-right">
            <div className="col-span-12 sm:col-span-7">
              <OrganicPhotoFrame
                src="/assets/images/school/welcome-classroom.svg"
                alt="Representative storybook illustration of a sunlit LEO Play School classroom"
                shape="arch"
                caption="Warm daylight & wooden shelves"
              />
            </div>
            <div className="col-span-12 sm:col-span-5 space-y-4">
              <OrganicPhotoFrame
                src="/assets/images/hero/hero-reading.svg"
                alt="Representative storybook illustration of educator and children sharing a picture book"
                shape="pebble"
              />
              <div className="rounded-3xl bg-[#FFE397] border border-[#F0D98A] p-5 text-center shadow-xs">
                <IllustratedFlower
                  className="w-9 h-9 mx-auto mb-2"
                  petalColor="#FFFEFA"
                  centerColor="#A64F2B"
                />
                <p className="font-handwritten text-2xl text-[#294A37] leading-snug m-0">
                  “Childhood is not a race. It is a time to discover.”
                </p>
              </div>
            </div>
          </div>

          {/* School Narrative */}
          <div className="lg:col-span-6 space-y-6" data-aos="fade-left">
            <SectionHeading
              id="our-story-heading"
              label="02 / OUR LITTLE WORLD"
              title="A Place Where Childhood Can Bloom."
            />

            <div className="space-y-4 text-[17px] text-[#483A33] leading-relaxed">
              <p className="m-0">
                LEO Play School represents an early childhood learning environment built around curiosity, imagination, caring relationships and meaningful everyday experiences.
              </p>
              <p className="m-0">
                Young children explore the world through play, observation, conversation, movement and interaction. Each child brings unique interests, experiences and ways of learning.
              </p>
              <p className="m-0">
                Our demonstration educational philosophy celebrates childhood by combining playful discovery, creative activities, familiar routines and thoughtful guidance in an inclusive learning environment.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#EAF4DA] border border-[#C6DDB0] p-5">
                <h3 className="font-heading font-bold text-xl text-[#294A37] mb-1.5">
                  Our Mission
                </h3>
                <p className="text-sm text-[#483A33] leading-relaxed m-0">
                  To showcase early childhood education that encourages curiosity, creativity, emotional comfort, social interaction and joyful learning.
                </p>
              </div>
              <div className="rounded-2xl bg-[#FDE8DA] border border-[#F1C6AA] p-5">
                <h3 className="font-heading font-bold text-xl text-[#294A37] mb-1.5">
                  Our Vision
                </h3>
                <p className="text-sm text-[#483A33] leading-relaxed m-0">
                  To represent a nurturing environment where every child is valued as an individual and encouraged to explore the world at a comfortable pace.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Eight School Values */}
        <div className="rounded-[28px] bg-[#F8F1E4] border border-[#E5DBCC] p-6 sm:p-8">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#426B50] mb-4 text-center">
            Eight Core Demonstration Values
          </p>
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {SCHOOL_VALUES.map((val) => (
              <span
                key={val.label}
                className="px-4 py-2 rounded-full text-sm sm:text-base font-extrabold border border-[#E5DBCC]"
                style={{ backgroundColor: val.bg, color: val.text }}
              >
                {val.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
