import React, { useState } from 'react';
import { BILINGUAL_VOCABULARY } from '../data/bilingualVocabulary';

function VocabularyMotif({ motif, accent }) {
  return (
    <svg viewBox="0 0 120 120" className="w-24 h-24 sm:w-28 sm:h-28 mx-auto" role="img" aria-label={`${motif} illustration`}>
      <circle cx="60" cy="60" r="52" fill="#FFFEFA" stroke="#E5DBCC" strokeWidth="3" />
      {motif === 'sun' && <circle cx="60" cy="60" r="26" fill="#FFE397" stroke={accent} strokeWidth="3" />}
      {motif === 'moon' && <path d="M68 34 A26 26 0 1 0 86 78 A20 20 0 1 1 68 34 Z" fill="#DDD7F4" stroke={accent} strokeWidth="2.5" />}
      {motif === 'flower' && (
        <g transform="translate(60,60)">
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx="0" cy="-16" r="10" fill="#F2CDD4" transform={`rotate(${a})`} />
          ))}
          <circle cx="0" cy="0" r="9" fill="#FFE397" />
        </g>
      )}
      {motif === 'tree' && (
        <g>
          <rect x="55" y="64" width="10" height="28" rx="4" fill="#A27345" />
          <circle cx="60" cy="50" r="24" fill="#DCECC3" stroke="#426B50" strokeWidth="2.5" />
        </g>
      )}
      {motif === 'butterfly' && (
        <g transform="translate(60,60)">
          <ellipse cx="-16" cy="-8" rx="14" ry="11" fill="#F5B28A" />
          <ellipse cx="16" cy="-8" rx="14" ry="11" fill="#F5B28A" />
          <ellipse cx="-12" cy="10" rx="10" ry="9" fill="#FFE397" />
          <ellipse cx="12" cy="10" rx="10" ry="9" fill="#FFE397" />
          <rect x="-3" y="-16" width="6" height="32" rx="3" fill="#483A33" />
        </g>
      )}
      {motif === 'apple' && (
        <g>
          <circle cx="60" cy="65" r="22" fill="#F2CDD4" stroke="#984B60" strokeWidth="2.5" />
          <path d="M60 44 V34" stroke="#426B50" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="68" cy="36" rx="7" ry="4" fill="#DCECC3" />
        </g>
      )}
      {motif === 'book' && (
        <path d="M28 44 Q44 36 60 46 Q76 36 92 44 V82 Q76 74 60 82 Q44 74 28 82 Z" fill="#DDD7F4" stroke="#66548E" strokeWidth="2.5" />
      )}
      {motif === 'water' && (
        <path d="M60 30 C44 52 38 64 38 74 A22 22 0 0 0 82 74 C82 64 76 52 60 30 Z" fill="#DCEEF8" stroke="#356781" strokeWidth="2.5" />
      )}
      {motif === 'bird' && (
        <g transform="translate(60,64)">
          <ellipse cx="0" cy="0" rx="22" ry="16" fill="#DCEEF8" stroke="#356781" strokeWidth="2.5" />
          <circle cx="16" cy="-10" r="10" fill="#DCEEF8" stroke="#356781" strokeWidth="2.5" />
          <polygon points="25,-12 34,-9 25,-6" fill="#F5B28A" />
        </g>
      )}
      {motif === 'rainbow' && (
        <g>
          <path d="M30 76 A30 30 0 0 1 90 76" fill="none" stroke="#F5B28A" strokeWidth="7" strokeLinecap="round" />
          <path d="M38 76 A22 22 0 0 1 82 76" fill="none" stroke="#FFE397" strokeWidth="7" strokeLinecap="round" />
          <path d="M46 76 A14 14 0 0 1 74 76" fill="none" stroke="#DCECC3" strokeWidth="6" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

export default function BilingualVocabulary() {
  const [selectedId, setSelectedId] = useState(BILINGUAL_VOCABULARY[0].id);
  const current =
    BILINGUAL_VOCABULARY.find((w) => w.id === selectedId) || BILINGUAL_VOCABULARY[0];

  return (
    <div className="space-y-6">
      {/* Featured Word Card */}
      <div
        className="rounded-[32px] p-6 sm:p-8 border-2 border-[#E5DBCC] grid grid-cols-1 md:grid-cols-12 gap-6 items-center shadow-sm"
        style={{ backgroundColor: current.color }}
      >
        <div className="md:col-span-4">
          <VocabularyMotif motif={current.motif} accent={current.accent} />
        </div>
        <div className="md:col-span-8 space-y-2 text-center md:text-left">
          <span
            className="inline-block px-3.5 py-1 rounded-full bg-[#FFFEFA] text-xs font-extrabold"
            style={{ color: current.accent }}
          >
            Illustrative Bilingual Picture Card
          </span>
          <div className="flex flex-wrap items-baseline justify-center md:justify-start gap-x-4 gap-y-1">
            <h3 className="font-heading font-extrabold text-3xl sm:text-4xl text-[#294A37] m-0">
              {current.english}
            </h3>
            <span className="text-2xl text-[#6F625A]" aria-hidden="true">•</span>
            <p lang="ta" className="tamil-display text-3xl sm:text-4xl text-[#294A37] m-0">
              {current.tamil}
            </p>
          </div>
          <p className="font-handwritten text-xl text-[#483A33] m-0">
            Pronunciation guide: “{current.transliteration}”
          </p>
        </div>
      </div>

      {/* 10 Vocabulary Selectors */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {BILINGUAL_VOCABULARY.map((word) => {
          const isSelected = word.id === selectedId;
          return (
            <button
              key={word.id}
              type="button"
              onClick={() => setSelectedId(word.id)}
              aria-pressed={isSelected}
              className={`rounded-2xl p-3.5 border-2 text-left transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#294A37] bg-[#FFFEFA] shadow-md -translate-y-0.5'
                  : 'border-[#E5DBCC] bg-[#FFFEFA]/85 hover:bg-[#FFFEFA]'
              }`}
            >
              <span className="block text-sm font-extrabold text-[#294A37]">
                {word.english}
              </span>
              <span
                lang="ta"
                className="tamil-text block text-base font-bold mt-0.5"
                style={{ color: word.accent }}
              >
                {word.tamil}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
