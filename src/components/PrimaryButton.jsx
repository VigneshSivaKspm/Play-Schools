import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function PrimaryButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  icon: CustomIcon,
  type = 'button',
}) {
  const variantClass =
    variant === 'secondary'
      ? 'btn-leo-secondary'
      : variant === 'apricot'
      ? 'btn-leo-apricot'
      : 'btn-leo-primary';

  const content = (
    <>
      <span>{children}</span>
      {CustomIcon ? (
        <CustomIcon className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
      ) : variant === 'primary' ? (
        <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
      ) : null}
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={`${variantClass} ${className}`}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`${variantClass} ${className}`}>
      {content}
    </button>
  );
}
