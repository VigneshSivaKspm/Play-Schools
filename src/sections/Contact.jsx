import React from 'react';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { REGIONAL_AUDIENCES } from '../data/locations';
import SectionHeading from '../components/SectionHeading';
import OrganicPhotoFrame from '../components/OrganicPhotoFrame';
import DemoNotice from '../components/DemoNotice';

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="leo-section-pad bg-[#FFF9EF]"
    >
      <div className="leo-container space-y-10">
        <SectionHeading
          id="contact-heading"
          label="31 / SAY A LITTLE HELLO"
          title="Let's Explore Your Child's Learning Journey."
          description="Sample preschool location, demonstration contact placeholders and illustrative office hours."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Contact Placeholders */}
          <div className="lg:col-span-6 space-y-5" data-aos="fade-up">
            <div className="rounded-[30px] bg-[#FFFEFA] border-2 border-[#E5DBCC] p-6 sm:p-8 space-y-5 shadow-xs">
              <div className="space-y-2">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#426B50] m-0">
                  Sample Play School Location
                </p>
                <p className="font-heading font-bold text-2xl text-[#294A37] m-0">
                  {BRAND_CONFIG.businessName}
                </p>
                <p className="flex items-start gap-2.5 text-base font-semibold text-[#483A33] m-0">
                  <MapPin className="w-5 h-5 text-[#A64F2B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {BRAND_CONFIG.location.fullPlaceholder}
                    <span className="block text-xs text-[#6F625A] font-normal mt-0.5">
                      {BRAND_CONFIG.location.addressNote}
                    </span>
                  </span>
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#F8F1E4] text-sm">
                <div className="space-y-1">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#6F625A] m-0">
                    Telephone (Placeholder)
                  </p>
                  <p className="flex items-center gap-2 font-bold text-[#294A37] m-0">
                    <Phone className="w-4 h-4 text-[#426B50]" aria-hidden="true" />
                    <span>{BRAND_CONFIG.contact.phone}</span>
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#6F625A] m-0">
                    General Enquiry Email
                  </p>
                  <p className="flex items-center gap-2 font-bold text-[#294A37] m-0 break-all">
                    <Mail className="w-4 h-4 text-[#426B50] shrink-0" aria-hidden="true" />
                    <span>{BRAND_CONFIG.contact.generalEmail}</span>
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#6F625A] m-0">
                    Admission Information Email
                  </p>
                  <p className="flex items-center gap-2 font-bold text-[#294A37] m-0 break-all">
                    <Mail className="w-4 h-4 text-[#426B50] shrink-0" aria-hidden="true" />
                    <span>{BRAND_CONFIG.contact.admissionsEmail}</span>
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#6F625A] m-0">
                    Parent Information Email
                  </p>
                  <p className="flex items-center gap-2 font-bold text-[#294A37] m-0 break-all">
                    <Mail className="w-4 h-4 text-[#426B50] shrink-0" aria-hidden="true" />
                    <span>{BRAND_CONFIG.contact.parentsEmail}</span>
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F8F1E4]">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#6F625A] mb-2 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#426B50]" aria-hidden="true" />
                  Sample Office Hours (Illustrative)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs sm:text-sm">
                  {BRAND_CONFIG.contact.officeHours.map((row) => (
                    <div key={row.days} className="rounded-xl bg-[#FFF9EF] border border-[#E5DBCC] p-2.5">
                      <span className="block font-bold text-[#294A37]">{row.days}</span>
                      <span className="text-[#483A33]">{row.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a href="#admission-enquiry" className="btn-leo-primary">
                  <span>Preview Admission Enquiry</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a href="#parent-resources" className="btn-leo-secondary !min-h-[48px] text-sm">
                  <span>Parent Information</span>
                </a>
              </div>
            </div>

            <div className="rounded-[24px] bg-[#F8F1E4] border border-[#E5DBCC] p-5 space-y-2.5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#426B50] m-0">
                Sample Regional Audiences (Not Verified Branches or Transport Routes)
              </p>
              <div className="flex flex-wrap gap-2">
                {REGIONAL_AUDIENCES.map((city) => (
                  <span
                    key={city}
                    className="px-3 py-1 rounded-full bg-[#FFFEFA] border border-[#E5DBCC] text-xs sm:text-sm font-bold text-[#294A37]"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>

            <DemoNotice>
              All contact details, email placeholders, office hours and regional audience labels are illustrative demonstration placeholders.
            </DemoNotice>
          </div>

          {/* Right: Schoolhouse Visual */}
          <div className="lg:col-span-6" data-aos="fade-up" data-aos-delay="80">
            <OrganicPhotoFrame
              src="/assets/images/contact/school-entrance.svg"
              alt="Representative storybook illustration of a welcoming preschool entrance with sunny garden flowers"
              shape="soft-arch"
              caption="Conceptual storybook school surroundings — illustration only"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
