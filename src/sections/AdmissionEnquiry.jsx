import React from 'react';
import SectionHeading from '../components/SectionHeading';
import OrganicPhotoFrame from '../components/OrganicPhotoFrame';
import AdmissionEnquiryPreview from '../components/AdmissionEnquiryPreview';

export default function AdmissionEnquiry({ selectedProgrammeName }) {
  return (
    <section
      id="admission-enquiry"
      aria-labelledby="admission-enquiry-heading"
      className="leo-section-pad bg-[#F8F1E4]"
    >
      <div className="leo-container space-y-10" data-aos="fade-up">
        <SectionHeading
          id="admission-enquiry-heading"
          label="29 / EXPLORE YOUR LEARNING OPTIONS"
          title="Every Wonderful Journey Begins With a Little Step."
          description="Preview how a preschool enquiry interface may help parents explore learning programmes, daily routines and care preferences."
          handwrittenNote="Let's Begin a Little Adventure"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Storybook Panel */}
          <div className="lg:col-span-5 space-y-6">
            <OrganicPhotoFrame
              src="/assets/images/admissions/enquiry-scene.svg"
              alt="Representative storybook illustration of supervised preschool play and colourful wooden blocks"
              shape="arch"
              caption="Warm classrooms designed for little explorers"
            />

            <div className="rounded-[28px] bg-[#FFFEFA] border border-[#E5DBCC] p-6 space-y-3">
              <div className="flex items-center gap-3 text-sm font-extrabold text-[#294A37]">
                <span className="px-2.5 py-1 rounded-full bg-[#FDE8DA] text-[#A64F2B]">01</span>
                <span>Explore Learning Programmes</span>
              </div>
              <div className="flex items-center gap-3 text-sm font-extrabold text-[#294A37]">
                <span className="px-2.5 py-1 rounded-full bg-[#FFF3CC] text-[#826018]">02</span>
                <span>Discover the Learning Environment</span>
              </div>
              <div className="flex items-center gap-3 text-sm font-extrabold text-[#294A37]">
                <span className="px-2.5 py-1 rounded-full bg-[#EAF4DA] text-[#294A37]">03</span>
                <span>Understand Family Preferences</span>
              </div>
            </div>
          </div>

          {/* Right Form Preview */}
          <div className="lg:col-span-7">
            <AdmissionEnquiryPreview selectedProgrammeName={selectedProgrammeName} />
          </div>
        </div>
      </div>
    </section>
  );
}
