import React from 'react';
import { ArrowRight, CheckSquare } from 'lucide-react';
import {
  ADMISSION_STAGES,
  PARENT_VERIFICATION_CHECKLIST,
} from '../data/admissions';
import SectionHeading from '../components/SectionHeading';
import AdmissionStage from '../components/AdmissionStage';
import DemoNotice from '../components/DemoNotice';

export default function AdmissionJourney() {
  return (
    <section
      id="admission-journey"
      aria-labelledby="admission-journey-heading"
      className="leo-section-pad bg-[#FFF9EF]"
    >
      <div className="leo-container space-y-10">
        <SectionHeading
          id="admission-journey-heading"
          label="28 / YOUR LITTLE ONE'S NEXT CHAPTER"
          title="A Beautiful Beginning Starts With Understanding."
          description="Explore an illustrative preschool admission journey designed to help families understand programme options, learning environments and important care considerations."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {ADMISSION_STAGES.map((stage, idx) => (
            <AdmissionStage key={stage.number} stage={stage} index={idx} />
          ))}
        </div>

        {/* Parent Verification Checklist */}
        <div className="rounded-[32px] bg-[#EAF4DA] border-2 border-[#C6DDB0] p-6 sm:p-9 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#426B50] m-0">
                Practical Parent Verification Checklist
              </p>
              <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#294A37] mt-1 mb-0">
                What Families Should Verify With a Real Preschool
              </h3>
            </div>
            <a href="#admission-enquiry" className="btn-leo-primary shrink-0">
              <span>Preview Admission Enquiry</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {PARENT_VERIFICATION_CHECKLIST.map((item) => (
              <div
                key={item}
                className="rounded-2xl bg-[#FFFEFA] border border-[#C6DDB0] px-4 py-3 flex items-start gap-2.5 text-sm font-bold text-[#294A37]"
              >
                <CheckSquare className="w-4 h-4 text-[#426B50] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <DemoNotice>
            Actual institutions may request age-verification or enrolment documents according to their real-world policies. This demonstration website never requests, accepts or uploads birth certificates, identity documents, medical records, photographs or residential addresses.
          </DemoNotice>
        </div>
      </div>
    </section>
  );
}
