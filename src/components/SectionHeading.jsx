import React from 'react';

export default function SectionHeading({
  label,
  title,
  description,
  align = 'left',
  dark = false,
  handwrittenNote,
  id,
}) {
  const alignClasses = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignClasses} max-w-3xl gap-3.5`}>
      {label && (
        <span
          className={`storybook-chapter-pill ${
            dark ? '!bg-[#294A37] !text-[#DCECC3] !border-[#426B50]' : ''
          }`}
        >
          {label}
        </span>
      )}
      <h2
        id={id}
        className={`leo-section-h2 ${dark ? 'text-[#FFF9EF]' : 'text-[#294A37]'}`}
      >
        {title}
      </h2>
      {handwrittenNote && (
        <p className={`storybook-margin-note ${dark ? '!text-[#FFE397]' : ''}`}>
          {handwrittenNote}
        </p>
      )}
      {description && (
        <p
          className={`text-[17px] sm:text-[18px] leading-relaxed ${
            dark ? 'text-[#E7EFE9]' : 'text-[#6F625A]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
