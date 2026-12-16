import React, { useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';

export default function BrandLogo({
  showTagline = false,
  darkSurface = false,
  size = 'header',
  onClick,
}) {
  const [imgSrc, setImgSrc] = useState(BRAND_CONFIG.localLogoPath);

  const handleImgError = () => {
    if (imgSrc !== BRAND_CONFIG.officialLogoUrl) {
      setImgSrc(BRAND_CONFIG.officialLogoUrl);
    }
  };

  const sizeClasses =
    size === 'footer'
      ? 'h-[42px] md:h-[48px] w-auto'
      : size === 'drawer'
      ? 'h-[38px] w-auto'
      : 'h-[36px] sm:h-[42px] lg:h-[50px] w-auto';

  return (
    <a
      href="#top"
      onClick={onClick}
      className="inline-flex items-center gap-3 no-underline group focus-visible:outline-none"
      aria-label={`${BRAND_CONFIG.businessName} — ${BRAND_CONFIG.tagline}`}
    >
      <span
        className={`inline-flex items-center justify-center rounded-2xl shrink-0 transition-transform duration-200 group-hover:scale-[1.02] ${
          darkSurface
            ? 'bg-[#FFFEFA] px-2.5 py-1.5 shadow-sm border border-[#E5DBCC]/40'
            : 'bg-[#FFFEFA] px-1.5 py-1 border border-[#E5DBCC]/60'
        }`}
      >
        <img
          src={imgSrc}
          onError={handleImgError}
          alt={`${BRAND_CONFIG.businessName} official logo`}
          className={`${sizeClasses} object-contain block select-none`}
          decoding="async"
        />
      </span>
      <span className="flex flex-col text-left">
        <span
          className={`font-heading font-extrabold leading-tight tracking-tight text-lg sm:text-xl lg:text-[1.35rem] ${
            darkSurface ? 'text-[#FFF9EF]' : 'text-[#294A37]'
          }`}
        >
          {BRAND_CONFIG.businessName}
        </span>
        {showTagline && (
          <span
            className={`text-[11px] sm:text-xs font-semibold tracking-wide leading-tight ${
              darkSurface ? 'text-[#DCECC3]' : 'text-[#6F625A]'
            }`}
          >
            {BRAND_CONFIG.tagline}
          </span>
        )}
      </span>
    </a>
  );
}
