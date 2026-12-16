import React from 'react';
import ImageWithFallback from './ImageWithFallback';

export default function OrganicPhotoFrame({
  src,
  alt,
  shape = 'arch',
  className = '',
  eager = false,
  caption,
}) {
  const frameClass =
    shape === 'circle'
      ? 'photo-circle aspect-square'
      : shape === 'pebble'
      ? 'photo-pebble aspect-[4/3]'
      : shape === 'soft-arch'
      ? 'photo-soft-arch aspect-[5/4]'
      : shape === 'rounded'
      ? 'photo-rounded-card aspect-[4/3]'
      : 'photo-arch aspect-[4/5] sm:aspect-[5/4]';

  return (
    <figure className={`m-0 ${className}`}>
      <div className={`${frameClass} photo-hover-zoom bg-[#F8F1E4] w-full`}>
        <ImageWithFallback
          src={src}
          alt={alt}
          eager={eager}
          className="w-full h-full object-cover block"
        />
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-center font-handwritten text-base sm:text-lg text-[#6F625A]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
