import React, { useState } from 'react';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { PROGRAMMES } from '../data/programmes';
import DemoNotice from './DemoNotice';

const AGE_GROUPS = [
  '1.5–2.5 Years',
  '2–3 Years',
  '3–4 Years',
  '4–5 Years',
  '5–6 Years',
  'Exploring Programme Options',
];

const LEARNING_INTERESTS = [
  'First Play School Experience',
  'Play-Based Learning',
  'Early Language Development',
  'Creative Activities',
  'Kindergarten Readiness',
  'Extended Care Information',
  'Exploring My Options',
];

const PROGRAMME_FORMATS = [
  'Morning Programme',
  'Half-Day Programme',
  'Extended Care Concept',
  'Parent-and-Child Activities',
  'Weekend Workshop',
  'Not Yet Decided',
];

export default function ProgrammeFinder({ onOpenProgramme }) {
  const [ageGroup, setAgeGroup] = useState('Exploring Programme Options');
  const [interest, setInterest] = useState('Exploring My Options');
  const [format, setFormat] = useState('Not Yet Decided');
  const [hasSearched, setHasSearched] = useState(false);

  const matchingProgrammes = PROGRAMMES.filter((prog) => {
    const matchesAge =
      ageGroup === 'Exploring Programme Options' ||
      prog.ageRange === ageGroup ||
      (ageGroup === '2–3 Years' && prog.id === 'daycare-concepts') ||
      (ageGroup === '3–4 Years' && (prog.id === 'daycare-concepts' || prog.id === 'creative-workshops')) ||
      (ageGroup === '4–5 Years' && (prog.id === 'daycare-concepts' || prog.id === 'creative-workshops')) ||
      (ageGroup === '5–6 Years' && (prog.id === 'daycare-concepts' || prog.id === 'creative-workshops')) ||
      (ageGroup === '1.5–2.5 Years' && prog.id === 'family-sessions');

    const matchesInterest =
      interest === 'Exploring My Options' || prog.interests.includes(interest);

    const matchesFormat =
      format === 'Not Yet Decided' || prog.formats.includes(format);

    return matchesAge && matchesInterest && matchesFormat;
  });

  const handleReset = () => {
    setAgeGroup('Exploring Programme Options');
    setInterest('Exploring My Options');
    setFormat('Not Yet Decided');
    setHasSearched(false);
  };

  return (
    <div className="rounded-[34px] bg-[#FFFEFA] border-2 border-[#E5DBCC] shadow-lg p-6 sm:p-9 lg:p-10">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setHasSearched(true);
        }}
        className="grid grid-cols-1 md:grid-cols-3 gap-5"
      >
        <div>
          <label
            htmlFor="finder-age-group"
            className="block text-sm font-extrabold text-[#294A37] mb-2"
          >
            Illustrative Age Group
          </label>
          <select
            id="finder-age-group"
            value={ageGroup}
            onChange={(e) => {
              setAgeGroup(e.target.value);
              setHasSearched(true);
            }}
            className="w-full min-h-[50px] px-4 rounded-[14px] bg-[#FFF9EF] border-2 border-[#E5DBCC] text-[#483A33] font-semibold text-[15px] focus:border-[#426B50]"
          >
            {AGE_GROUPS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="finder-interest"
            className="block text-sm font-extrabold text-[#294A37] mb-2"
          >
            Learning Interest
          </label>
          <select
            id="finder-interest"
            value={interest}
            onChange={(e) => {
              setInterest(e.target.value);
              setHasSearched(true);
            }}
            className="w-full min-h-[50px] px-4 rounded-[14px] bg-[#FFF9EF] border-2 border-[#E5DBCC] text-[#483A33] font-semibold text-[15px] focus:border-[#426B50]"
          >
            {LEARNING_INTERESTS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="finder-format"
            className="block text-sm font-extrabold text-[#294A37] mb-2"
          >
            Preferred Programme Format
          </label>
          <select
            id="finder-format"
            value={format}
            onChange={(e) => {
              setFormat(e.target.value);
              setHasSearched(true);
            }}
            className="w-full min-h-[50px] px-4 rounded-[14px] bg-[#FFF9EF] border-2 border-[#E5DBCC] text-[#483A33] font-semibold text-[15px] focus:border-[#426B50]"
          >
            {PROGRAMME_FORMATS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3 flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" className="btn-leo-primary">
              <span>Explore Learning Programmes</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="btn-leo-secondary !min-h-[48px] !px-5 text-sm"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset Selection</span>
            </button>
          </div>
          <span className="font-handwritten text-lg text-[#426B50] inline-flex items-center gap-1.5">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            Showing {matchingProgrammes.length} illustrative{' '}
            {matchingProgrammes.length === 1 ? 'stage' : 'stages'}
          </span>
        </div>
      </form>

      {/* Filtered results */}
      <div className="mt-7 pt-6 border-t border-[#E5DBCC]">
        {matchingProgrammes.length === 0 ? (
          <div className="rounded-2xl bg-[#FFF9EF] border border-[#E5DBCC] p-6 text-center space-y-3">
            <p className="font-heading font-bold text-xl text-[#294A37]">
              No single illustrative combination matched all three filters.
            </p>
            <p className="text-sm text-[#6F625A] max-w-xl mx-auto">
              Real early learning programmes are often flexible across formats and interests. Try broadening one selection or view all eight stages below.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="btn-leo-secondary !min-h-[44px] text-sm"
            >
              Show All Illustrative Stages
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(hasSearched ? matchingProgrammes : matchingProgrammes.slice(0, 4)).map((prog) => (
              <div
                key={prog.id}
                className="rounded-2xl p-4 border flex flex-col justify-between gap-3 transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: prog.bgColor, borderColor: prog.borderColor }}
              >
                <div>
                  <span
                    className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#FFFEFA] mb-2"
                    style={{ color: prog.textColor }}
                  >
                    {prog.ageRange}
                  </span>
                  <h3 className="font-heading font-bold text-lg text-[#294A37] leading-snug">
                    {prog.name}
                  </h3>
                  <p className="text-xs text-[#483A33] mt-1 line-clamp-2">
                    {prog.overview}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenProgramme(prog)}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold cursor-pointer hover:underline text-left"
                  style={{ color: prog.textColor }}
                >
                  <span>View Programme Preview</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        )}

        <DemoNotice className="mt-5">
          Age groups and programme matching are illustrative. Actual placement should be discussed with an appropriate early childhood education provider. Temporary presentation state only—nothing is stored or submitted.
        </DemoNotice>
      </div>
    </div>
  );
}
