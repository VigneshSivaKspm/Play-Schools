import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import OrganicPhotoFrame from '../components/OrganicPhotoFrame';
import GardenLandscape from '../components/GardenLandscape';
import IllustratedFlower from '../components/IllustratedFlower';

export default function FinalCTA() {
  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className="relative pt-14 sm:pt-20 pb-0 bg-[#FFF3CC]/60 overflow-hidden"
    >
      <div className="leo-container relative z-10 pb-8">
        <div className="rounded-[38px] bg-[#FFFEFA] border-2 border-[#E5DBCC] shadow-xl p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5" data-aos="fade-up">
            <div className="flex items-center gap-2">
              <IllustratedFlower className="w-8 h-8" petalColor="#F5B28A" centerColor="#FFE397" />
              <span className="storybook-chapter-pill">
                <Sparkles className="w-3.5 h-3.5 text-[#A64F2B]" aria-hidden="true" />
                A Hopeful Beginning
              </span>
            </div>

            <h2
              id="final-cta-heading"
              className="leo-section-h2 text-[#294A37] m-0"
            >
              Let Their Little{' '}
              <span className="text-[#A64F2B]">Wonder Grow.</span>
            </h2>

            <p className="text-[17px] sm:text-[19px] text-[#483A33] leading-relaxed max-w-xl m-0">
              Discover a world of playful learning, caring relationships, colourful experiences and beautiful little beginnings.
            </p>

            <p className="font-handwritten text-2xl text-[#426B50] m-0">
              “Big adventures begin with little footsteps.”
            </p>
            <p lang="ta" className="tamil-display text-lg sm:text-xl text-[#66548E] m-0">
              சின்னச் சின்ன அடிகள், அழகான புதிய பயணங்கள்.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a href="#admission-journey" className="btn-leo-primary">
                <span>Explore Admission Information</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a href="#programmes" className="btn-leo-secondary">
                <span>Discover Our Learning Programmes</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5" data-aos="fade-up" data-aos-delay="80">
            <OrganicPhotoFrame
              src="/assets/images/final-cta/sunlit-play.svg"
              alt="Representative storybook illustration of young children exploring joyfully in a sunlit garden"
              shape="arch"
            />
          </div>
        </div>
      </div>

      <GardenLandscape className="w-full h-20 sm:h-28" variant="cta" />
    </section>
  );
}
