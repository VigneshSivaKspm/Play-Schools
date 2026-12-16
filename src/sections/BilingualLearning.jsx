import React from 'react';
import { TAMIL_STATEMENT, BILINGUAL_CONCEPTS } from '../data/bilingualVocabulary';
import SectionHeading from '../components/SectionHeading';
import BilingualVocabulary from '../components/BilingualVocabulary';
import DemoNotice from '../components/DemoNotice';

export default function BilingualLearning() {
  return (
    <section
      id="bilingual-learning"
      aria-labelledby="bilingual-heading"
      className="leo-section-pad bg-[#ECE8FA]/65"
    >
      <div className="leo-container space-y-10" data-aos="fade-up">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <SectionHeading
              id="bilingual-heading"
              label="23 / LITTLE WORDS, WONDERFUL CONNECTIONS"
              title="Learning Through Familiar Voices."
              description="Familiar language, songs, stories and everyday conversations can create meaningful opportunities for children to participate in learning experiences."
            />
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-[28px] bg-[#FFF3CC] border-2 border-[#F0D98A] p-6 text-center shadow-xs">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#826018] mb-2">
                Tamil Learning Warmth
              </p>
              <p
                lang="ta"
                className="tamil-display text-2xl sm:text-3xl text-[#294A37] m-0"
              >
                {TAMIL_STATEMENT}
              </p>
              <p className="font-handwritten text-lg text-[#6F625A] mt-2 m-0">
                (Let us learn through play. Let us grow with joy.)
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {BILINGUAL_CONCEPTS.map((c) => (
            <article
              key={c.id}
              className="rounded-[26px] p-5 sm:p-6 border border-[#E5DBCC]"
              style={{ backgroundColor: c.bg }}
            >
              <h3
                className="font-heading font-bold text-xl mb-1.5"
                style={{ color: c.accent }}
              >
                {c.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#483A33] leading-relaxed m-0">
                {c.description}
              </p>
            </article>
          ))}
        </div>

        <BilingualVocabulary />

        <DemoNotice>
          Tamil, English and bilingual exposure concepts are illustrative only and do not represent a verified bilingual curriculum or guaranteed language proficiency.
        </DemoNotice>
      </div>
    </section>
  );
}
