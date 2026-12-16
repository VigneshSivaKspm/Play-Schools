import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import ImageWithFallback from './ImageWithFallback';

export default function GalleryLightbox({
  items,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}) {
  const closeRef = useRef(null);
  const previousFocusRef = useRef(null);
  const isOpen = currentIndex !== null && currentIndex >= 0 && currentIndex < items.length;

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;
    previousFocusRef.current = document.activeElement;
    const t = setTimeout(() => closeRef.current?.focus(), 40);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, onClose, onPrev, onNext]);

  if (!isOpen) return null;
  const item = items[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#294A37]/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery preview: ${item.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-3xl rounded-[32px] bg-[#FFFEFA] border-2 border-[#E5DBCC] shadow-2xl p-5 sm:p-7 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#426B50]">
              {item.category} • {currentIndex + 1} / {items.length}
            </span>
            <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#294A37] m-0">
              {item.title}
            </h3>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close gallery preview"
            className="w-11 h-11 rounded-full bg-[#F8F1E4] border border-[#E5DBCC] inline-flex items-center justify-center text-[#294A37] hover:bg-[#DCECC3] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="rounded-3xl overflow-hidden border border-[#E5DBCC] bg-[#FFF9EF] aspect-[16/11]">
          <ImageWithFallback
            src={item.src}
            alt={`Representative demonstration image: ${item.title}`}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="font-handwritten text-xl text-[#6F625A] m-0">{item.caption}</p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous image"
              className="btn-leo-secondary !min-h-[44px] !px-4 text-sm"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next image"
              className="btn-leo-primary !min-h-[44px] !px-4 text-sm"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
