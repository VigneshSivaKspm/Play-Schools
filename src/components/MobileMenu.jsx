import React, { useEffect, useRef, useState } from 'react';
import { X, ChevronDown, ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import BrandLogo from './BrandLogo';
import IllustratedFlower from './IllustratedFlower';
import DecorativeCloud from './DecorativeCloud';

export default function MobileMenu({ isOpen, onClose, onSelectProgramme }) {
  const [expandedGroup, setExpandedGroup] = useState('Programmes');
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement;
      const timer = setTimeout(() => closeButtonRef.current?.focus(), 40);
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };
      document.addEventListener('keydown', handleKeyDown);
      return () => {
        clearTimeout(timer);
        document.removeEventListener('keydown', handleKeyDown);
      };
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus?.();
      previousFocusRef.current = null;
    }
    return undefined;
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLinkClick = (sub) => {
    if (sub?.programmeId && onSelectProgramme) {
      onSelectProgramme(sub.programmeId);
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[#FFF9EF] text-[#483A33] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
    >
      {/* Top Drawer Header */}
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 py-4 bg-[#FFFEFA] border-b border-[#E5DBCC]">
        <BrandLogo showTagline size="drawer" onClick={onClose} />
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close mobile menu"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#F8F1E4] border border-[#E5DBCC] text-[#294A37] hover:bg-[#DCECC3] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={2} />
        </button>
      </div>

      {/* Decorative storybook illustrations */}
      <div className="relative px-5 pt-4 pb-2 flex items-center justify-between pointer-events-none select-none overflow-hidden">
        <DecorativeCloud className="w-20 h-11 opacity-80" />
        <span className="font-handwritten text-lg text-[#A64F2B]">
          {BRAND_CONFIG.tagline}
        </span>
        <IllustratedFlower className="w-10 h-10" petalColor="#F5B28A" centerColor="#FFE397" />
      </div>

      {/* Navigation List */}
      <nav aria-label="Mobile Main Navigation" className="px-5 py-3 flex-1 space-y-2.5">
        {BRAND_CONFIG.navigation.map((item) => {
          if (!item.dropdown) {
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="flex items-center justify-between px-4 py-3.5 rounded-2xl bg-[#FFFEFA] border border-[#E5DBCC] text-base font-bold text-[#294A37] hover:bg-[#EAF4DA] transition-colors"
              >
                <span>{item.label}</span>
                <ArrowRight className="w-4 h-4 text-[#426B50]" />
              </a>
            );
          }

          const isExpanded = expandedGroup === item.label;
          return (
            <div
              key={item.label}
              className="rounded-2xl bg-[#FFFEFA] border border-[#E5DBCC] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setExpandedGroup(isExpanded ? '' : item.label)}
                aria-expanded={isExpanded}
                className="w-full flex items-center justify-between px-4 py-3.5 text-base font-bold text-[#294A37] cursor-pointer"
              >
                <span>{item.label}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#426B50] transition-transform ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isExpanded && (
                <div className="px-3 pb-3 space-y-1.5 border-t border-[#F8F1E4] pt-2">
                  {item.dropdown.map((sub) => (
                    <a
                      key={sub.label}
                      href={sub.href}
                      onClick={() => handleLinkClick(sub)}
                      className="flex items-center justify-between px-3 py-2.5 rounded-xl text-[15px] font-semibold text-[#483A33] hover:bg-[#EAF4DA] hover:text-[#294A37] transition-colors"
                    >
                      <span>{sub.label}</span>
                      {sub.age && (
                        <span className="text-xs font-bold text-[#6F625A] bg-[#F8F1E4] px-2 py-0.5 rounded-full">
                          {sub.age}
                        </span>
                      )}
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        <a
          href="#contact"
          onClick={onClose}
          className="flex items-center justify-between px-4 py-3.5 rounded-2xl bg-[#FFFEFA] border border-[#E5DBCC] text-base font-bold text-[#294A37] hover:bg-[#EAF4DA] transition-colors"
        >
          <span>Contact &amp; Location Info</span>
          <ArrowRight className="w-4 h-4 text-[#426B50]" />
        </a>
      </nav>

      {/* Bottom CTA */}
      <div className="p-5 bg-[#F8F1E4] border-t border-[#E5DBCC] space-y-3">
        <a
          href="#admission-enquiry"
          onClick={onClose}
          className="btn-leo-primary w-full justify-center"
        >
          <span>Explore Admissions</span>
          <ArrowRight className="w-4 h-4" />
        </a>
        <p className="text-center text-xs text-[#6F625A] font-semibold">
          {BRAND_CONFIG.demonstrationNotice}
        </p>
      </div>
    </div>
  );
}
