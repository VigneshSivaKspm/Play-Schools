import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FAQAccordion({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id || '');

  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-btn-${item.id}`;

        return (
          <div
            key={item.id}
            className={`rounded-[24px] border-2 transition-colors ${
              isOpen
                ? 'bg-[#FFFEFA] border-[#426B50] shadow-sm'
                : 'bg-[#FFFEFA]/90 border-[#E5DBCC]'
            }`}
          >
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? '' : item.id)}
                className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer"
              >
                <span className="font-heading font-bold text-lg sm:text-xl text-[#294A37] leading-snug">
                  <span className="text-[#426B50] mr-2">{idx + 1}.</span>
                  {item.question}
                </span>
                <span
                  className={`shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors ${
                    isOpen
                      ? 'bg-[#426B50] text-white border-[#426B50]'
                      : 'bg-[#F8F1E4] text-[#294A37] border-[#E5DBCC]'
                  }`}
                >
                  {isOpen ? (
                    <Minus className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
                  ) : (
                    <Plus className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
                  )}
                </span>
              </button>
            </h3>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="px-5 sm:px-6 pb-5 pt-0 text-[15px] sm:text-base text-[#483A33] leading-relaxed border-t border-[#F8F1E4]"
              >
                <p className="pt-3.5 m-0">{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
