import React from 'react';
import { LANGUAGE_EXPERIENCES } from '../data/storybookPages';
import SectionHeading from '../components/SectionHeading';
import StorybookViewer from '../components/StorybookViewer';

export default function LanguageAndStorytelling() {
  return (
    <section
      id="language-storytelling"
      aria-labelledby="storytelling-heading"
      className="leo-section-pad bg-[#ECE8FA]"
    >
      <div className="leo-container space-y-10" data-aos="fade-up">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <SectionHeading
              id="storytelling-heading"
              label="07 / THE MAGIC OF WORDS"
              title="Every Story Opens a New Little World."
              description="Stories, songs, conversations and picture books can create opportunities for young children to explore language and express ideas."
            />

            <div className="rounded-[28px] bg-[#FFFEFA] border border-[#C9BFE9] p-5 sm:p-6">
              <h3 className="font-heading font-bold text-xl text-[#66548E] mb-3">
                Eight Illustrative Language Experiences
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 text-sm sm:text-[15px] text-[#483A33] list-none p-0 m-0">
                {LANGUAGE_EXPERIENCES.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-[#66548E] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <StorybookViewer />
          </div>
        </div>
      </div>
    </section>
  );
}
