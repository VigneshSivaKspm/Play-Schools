import React, { useState, useEffect } from 'react';
import { Menu, ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { useActiveSection } from '../hooks/useActiveSection';
import BrandLogo from './BrandLogo';
import NavigationDropdown from './NavigationDropdown';
import MobileMenu from './MobileMenu';

const TRACKED_SECTIONS = [
  'hero',
  'our-story',
  'programmes',
  'play-philosophy',
  'learning-spaces',
  'parent-resources',
  'admission-enquiry',
  'contact',
];

export default function Header({ onSelectProgramme }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(TRACKED_SECTIONS);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleDropdownLink = (_event, subItem) => {
    if (subItem?.programmeId && onSelectProgramme) {
      onSelectProgramme(subItem.programmeId);
    }
  };

  return (
    <>
      <header
        className={`sticky top-2 sm:top-3 z-40 transition-all duration-300 px-3 sm:px-6 lg:px-10 ${
          isScrolled ? 'pt-0' : 'pt-1'
        }`}
        data-aos="fade-down"
        data-aos-duration="650"
      >
        <div
          className={`mx-auto max-w-[1320px] rounded-[28px] sm:rounded-full bg-[#FFFEFA]/95 backdrop-blur-sm border border-[#E5DBCC] transition-all duration-300 ${
            isScrolled ? 'shadow-lg py-2 px-4 sm:px-6' : 'shadow-md py-2.5 sm:py-3 px-4 sm:px-7'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            {/* Left: Official Logo + Name + Tagline */}
            <div className="shrink-0">
              <BrandLogo showTagline size="header" />
            </div>

            {/* Centre: Desktop Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden xl:flex items-center gap-1"
            >
              {BRAND_CONFIG.navigation.map((item) => {
                if (item.dropdown) {
                  return (
                    <NavigationDropdown
                      key={item.label}
                      item={item}
                      isOpen={openDropdown === item.label}
                      onToggle={() =>
                        setOpenDropdown(openDropdown === item.label ? '' : item.label)
                      }
                      onClose={() => setOpenDropdown('')}
                      onSelectLink={handleDropdownLink}
                    />
                  );
                }

                const sectionKey = item.href.replace('#', '');
                const isActive = activeSection === sectionKey;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`px-3.5 py-2 rounded-full text-[15px] font-bold transition-colors ${
                      isActive
                        ? 'bg-[#EAF4DA] text-[#294A37]'
                        : 'text-[#483A33] hover:bg-[#FFF9EF] hover:text-[#426B50]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Right: Contact & Explore Admissions CTA */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <a
                href="#contact"
                className={`px-3.5 py-2 rounded-full text-[15px] font-bold transition-colors ${
                  activeSection === 'contact'
                    ? 'bg-[#EAF4DA] text-[#294A37]'
                    : 'text-[#483A33] hover:text-[#426B50]'
                }`}
              >
                Contact
              </a>
              <a
                href="#admission-enquiry"
                className="btn-leo-primary !min-h-[44px] !px-5 !py-2 text-sm"
              >
                <span>Explore Admissions</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>

            {/* Mobile/Tablet Menu Trigger */}
            <div className="flex xl:hidden items-center gap-2">
              <a
                href="#admission-enquiry"
                className="hidden sm:inline-flex lg:hidden btn-leo-primary !min-h-[42px] !px-4 !py-1.5 text-xs"
              >
                <span>Admissions</span>
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#F8F1E4] border border-[#E5DBCC] text-[#294A37] hover:bg-[#DCECC3] transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onSelectProgramme={onSelectProgramme}
      />
    </>
  );
}
