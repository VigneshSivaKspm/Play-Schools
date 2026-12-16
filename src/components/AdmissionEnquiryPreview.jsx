import React, { useState, useEffect } from 'react';
import { ArrowRight, RotateCcw, ShieldAlert, CheckCircle2 } from 'lucide-react';
import {
  ADMISSION_PREVIEW_OPTIONS,
  ADMISSION_DEMO_PRIVACY_HEADER,
  ADMISSION_PREVIEW_RESPONSE,
} from '../data/admissions';

const INITIAL_PREFERENCES = {
  ageGroup: 'Exploring Programme Options',
  programme: 'Not Yet Decided',
  format: 'Not Yet Decided',
  language: 'Bilingual Learning Exposure',
  extendedCare: 'Exploring Options',
  parentInterest: 'General Programme Information',
  admissionPeriod: 'Not Yet Decided',
};

export default function AdmissionEnquiryPreview({ selectedProgrammeName }) {
  const [prefs, setPrefs] = useState(INITIAL_PREFERENCES);
  const [showDemoPreviewMessage, setShowDemoPreviewMessage] = useState(false);

  useEffect(() => {
    if (selectedProgrammeName) {
      setPrefs((prev) => ({
        ...prev,
        programme: ADMISSION_PREVIEW_OPTIONS.programmes.includes(selectedProgrammeName)
          ? selectedProgrammeName
          : prev.programme,
      }));
    }
  }, [selectedProgrammeName]);

  const handleReset = () => {
    setPrefs(INITIAL_PREFERENCES);
    setShowDemoPreviewMessage(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowDemoPreviewMessage(true);
  };

  return (
    <div className="rounded-[34px] bg-[#FFFEFA] border-2 border-[#E5DBCC] shadow-lg p-6 sm:p-8 lg:p-9 space-y-5">
      {/* Prominent Privacy Notice */}
      <div
        role="alert"
        className="rounded-2xl bg-[#FFF3CC] border border-[#F0D98A] p-4 flex items-start gap-3 text-sm text-[#483A33]"
      >
        <ShieldAlert className="w-5 h-5 text-[#826018] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="font-bold m-0">{ADMISSION_DEMO_PRIVACY_HEADER}</p>
      </div>

      <div>
        <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#294A37] m-0">
          Preschool Admission Enquiry — Demo
        </h3>
        <p className="text-xs sm:text-sm text-[#6F625A] mt-1 m-0">
          Personal identity fields below are non-editable visual placeholders. Only programme preference selectors are interactive.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Disabled Visual Placeholder Identity Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="demo-parent-name" className="block text-xs font-extrabold text-[#6F625A] mb-1.5">
              Parent or Guardian Name (Disabled Demo Field)
            </label>
            <input
              id="demo-parent-name"
              type="text"
              disabled
              readOnly
              value=""
              placeholder="Demo placeholder — personal info disabled"
              className="w-full min-h-[46px] px-3.5 rounded-[14px] bg-[#F8F1E4] border border-[#E5DBCC] text-sm text-[#6F625A] cursor-not-allowed opacity-85"
            />
          </div>

          <div>
            <label htmlFor="demo-mobile" className="block text-xs font-extrabold text-[#6F625A] mb-1.5">
              Mobile Number (Disabled Demo Field)
            </label>
            <input
              id="demo-mobile"
              type="text"
              disabled
              readOnly
              value=""
              placeholder="+91 XXXXX XXXXX (Disabled)"
              className="w-full min-h-[46px] px-3.5 rounded-[14px] bg-[#F8F1E4] border border-[#E5DBCC] text-sm text-[#6F625A] cursor-not-allowed opacity-85"
            />
          </div>

          <div>
            <label htmlFor="demo-email" className="block text-xs font-extrabold text-[#6F625A] mb-1.5">
              Email Address (Disabled Demo Field)
            </label>
            <input
              id="demo-email"
              type="email"
              disabled
              readOnly
              value=""
              placeholder="parent@example.demo (Disabled)"
              className="w-full min-h-[46px] px-3.5 rounded-[14px] bg-[#F8F1E4] border border-[#E5DBCC] text-sm text-[#6F625A] cursor-not-allowed opacity-85"
            />
          </div>

          <div>
            <label htmlFor="demo-child-name" className="block text-xs font-extrabold text-[#6F625A] mb-1.5">
              Child's Name (Disabled Demo Field)
            </label>
            <input
              id="demo-child-name"
              type="text"
              disabled
              readOnly
              value=""
              placeholder="Child data collection disabled"
              className="w-full min-h-[46px] px-3.5 rounded-[14px] bg-[#F8F1E4] border border-[#E5DBCC] text-sm text-[#6F625A] cursor-not-allowed opacity-85"
            />
          </div>
        </div>

        {/* Interactive Non-Personal Programme Preference Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div>
            <label htmlFor="pref-age" className="block text-xs font-extrabold text-[#294A37] mb-1.5">
              Illustrative Age Group
            </label>
            <select
              id="pref-age"
              value={prefs.ageGroup}
              onChange={(e) => setPrefs({ ...prefs, ageGroup: e.target.value })}
              className="w-full min-h-[46px] px-3.5 rounded-[14px] bg-[#FFF9EF] border-2 border-[#E5DBCC] text-sm font-semibold text-[#483A33]"
            >
              {ADMISSION_PREVIEW_OPTIONS.ageGroups.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pref-programme" className="block text-xs font-extrabold text-[#294A37] mb-1.5">
              Preferred Learning Programme
            </label>
            <select
              id="pref-programme"
              value={prefs.programme}
              onChange={(e) => setPrefs({ ...prefs, programme: e.target.value })}
              className="w-full min-h-[46px] px-3.5 rounded-[14px] bg-[#FFF9EF] border-2 border-[#E5DBCC] text-sm font-semibold text-[#483A33]"
            >
              {ADMISSION_PREVIEW_OPTIONS.programmes.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pref-format" className="block text-xs font-extrabold text-[#294A37] mb-1.5">
              Preferred Programme Format
            </label>
            <select
              id="pref-format"
              value={prefs.format}
              onChange={(e) => setPrefs({ ...prefs, format: e.target.value })}
              className="w-full min-h-[46px] px-3.5 rounded-[14px] bg-[#FFF9EF] border-2 border-[#E5DBCC] text-sm font-semibold text-[#483A33]"
            >
              {ADMISSION_PREVIEW_OPTIONS.formats.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pref-language" className="block text-xs font-extrabold text-[#294A37] mb-1.5">
              Learning Language Preference
            </label>
            <select
              id="pref-language"
              value={prefs.language}
              onChange={(e) => setPrefs({ ...prefs, language: e.target.value })}
              className="w-full min-h-[46px] px-3.5 rounded-[14px] bg-[#FFF9EF] border-2 border-[#E5DBCC] text-sm font-semibold text-[#483A33]"
            >
              {ADMISSION_PREVIEW_OPTIONS.languages.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pref-care" className="block text-xs font-extrabold text-[#294A37] mb-1.5">
              Extended Care Interest
            </label>
            <select
              id="pref-care"
              value={prefs.extendedCare}
              onChange={(e) => setPrefs({ ...prefs, extendedCare: e.target.value })}
              className="w-full min-h-[46px] px-3.5 rounded-[14px] bg-[#FFF9EF] border-2 border-[#E5DBCC] text-sm font-semibold text-[#483A33]"
            >
              {ADMISSION_PREVIEW_OPTIONS.extendedCare.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="pref-interest" className="block text-xs font-extrabold text-[#294A37] mb-1.5">
              Parent Information Interest
            </label>
            <select
              id="pref-interest"
              value={prefs.parentInterest}
              onChange={(e) => setPrefs({ ...prefs, parentInterest: e.target.value })}
              className="w-full min-h-[46px] px-3.5 rounded-[14px] bg-[#FFF9EF] border-2 border-[#E5DBCC] text-sm font-semibold text-[#483A33]"
            >
              {ADMISSION_PREVIEW_OPTIONS.parentInterests.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="pref-period" className="block text-xs font-extrabold text-[#294A37] mb-1.5">
              Sample Admission Period
            </label>
            <select
              id="pref-period"
              value={prefs.admissionPeriod}
              onChange={(e) => setPrefs({ ...prefs, admissionPeriod: e.target.value })}
              className="w-full min-h-[46px] px-3.5 rounded-[14px] bg-[#FFF9EF] border-2 border-[#E5DBCC] text-sm font-semibold text-[#483A33]"
            >
              {ADMISSION_PREVIEW_OPTIONS.admissionPeriods.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="demo-additional-info" className="block text-xs font-extrabold text-[#6F625A] mb-1.5">
            Additional Information (Disabled Demo Field)
          </label>
          <textarea
            id="demo-additional-info"
            rows={2}
            disabled
            readOnly
            value=""
            placeholder="Non-editable placeholder — no personal, family or health notes are accepted."
            className="w-full px-3.5 py-2.5 rounded-[14px] bg-[#F8F1E4] border border-[#E5DBCC] text-sm text-[#6F625A] cursor-not-allowed opacity-85 resize-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button type="submit" className="btn-leo-primary">
            <span>Preview My Admission Enquiry</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="btn-leo-secondary !min-h-[50px] text-sm"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Reset Preferences</span>
          </button>
        </div>
      </form>

      {showDemoPreviewMessage && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-2xl bg-[#EAF4DA] border-2 border-[#426B50] p-5 space-y-2.5"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-[#294A37] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-sm sm:text-[15px] font-bold text-[#294A37] m-0">
              {ADMISSION_PREVIEW_RESPONSE}
            </p>
          </div>
          <p className="text-xs text-[#426B50] font-semibold m-0">
            Temporary preview preferences selected: {prefs.ageGroup} • {prefs.programme} • {prefs.format} • {prefs.language}
          </p>
        </div>
      )}
    </div>
  );
}
