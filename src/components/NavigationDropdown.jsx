import React, { useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

export default function NavigationDropdown({
  item,
  isOpen,
  onToggle,
  onClose,
  onSelectLink,
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        onClose();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const menuId = `nav-dropdown-${item.label.toLowerCase().replace(/\s+/g, '-')}`;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={menuId}
        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[15px] font-bold transition-colors cursor-pointer ${
          isOpen
            ? 'bg-[#EAF4DA] text-[#294A37]'
            : 'text-[#483A33] hover:bg-[#FFF9EF] hover:text-[#426B50]'
        }`}
      >
        <span>{item.label}</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          strokeWidth={2}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          id={menuId}
          role="menu"
          className="absolute left-0 top-full mt-2.5 w-72 rounded-3xl bg-[#FFFEFA] border border-[#E5DBCC] shadow-xl p-2.5 z-50"
        >
          {item.dropdown.map((sub) => (
            <a
              key={sub.label}
              href={sub.href}
              role="menuitem"
              onClick={(e) => {
                onClose();
                if (onSelectLink) {
                  onSelectLink(e, sub);
                }
              }}
              className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-2xl text-sm font-bold text-[#483A33] hover:bg-[#EAF4DA] hover:text-[#294A37] transition-colors"
            >
              <span>{sub.label}</span>
              {sub.age && (
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FFF9EF] text-[#6F625A] border border-[#E5DBCC]">
                  {sub.age}
                </span>
              )}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
