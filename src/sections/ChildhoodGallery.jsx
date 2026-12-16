import React, { useState } from 'react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GALLERY_NOTICE,
} from '../data/gallery';
import SectionHeading from '../components/SectionHeading';
import CategoryTabs from '../components/CategoryTabs';
import GalleryLightbox from '../components/GalleryLightbox';
import DemoNotice from '../components/DemoNotice';
import ImageWithFallback from '../components/ImageWithFallback';

export default function ChildhoodGallery() {
  const [activeCategory, setActiveCategory] = useState('All Little Moments');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems =
    activeCategory === 'All Little Moments'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="leo-section-pad bg-[#FFF9EF]"
    >
      <div className="leo-container space-y-9">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            id="gallery-heading"
            label="26 / IMAGINE THE EVERYDAY MOMENTS"
            title="Little Smiles. Colourful Discoveries."
            description="Explore illustrative moments of early learning, creativity, nature discovery, storytelling and meaningful play."
            handwrittenNote="A Collection of Little Wonders"
          />
          <div className="shrink-0">
            <CategoryTabs
              items={GALLERY_CATEGORIES}
              activeId={activeCategory}
              onChange={(cat) => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              ariaLabel="Filter gallery moments"
            />
          </div>
        </div>

        {/* Scrapbook-style Mosaic */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-start">
          {visibleItems.map((item, idx) => {
            const shapeClass =
              item.shape === 'arch'
                ? 'photo-arch aspect-[4/4.3]'
                : item.shape === 'circle'
                ? 'photo-circle aspect-square'
                : 'photo-rounded-card aspect-[4/3]';

            const bgTint =
              idx % 4 === 0
                ? '#FDE8DA'
                : idx % 4 === 1
                ? '#EAF4DA'
                : idx % 4 === 2
                ? '#ECE8FA'
                : '#FFF3CC';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                data-aos="fade-up"
                data-aos-delay={Math.min((idx % 4) * 50, 150)}
                className="group text-left rounded-[28px] p-4 border border-[#E5DBCC] shadow-xs hover:shadow-md transition-all cursor-pointer"
                style={{ backgroundColor: bgTint }}
              >
                <div className={`${shapeClass} photo-hover-zoom bg-[#FFFEFA] w-full mb-3`}>
                  <ImageWithFallback
                    src={item.src}
                    alt={`Representative demonstration illustration: ${item.title}`}
                    className="w-full h-full object-cover block"
                  />
                </div>
                <p className="font-heading font-bold text-base sm:text-lg text-[#294A37] m-0 group-hover:text-[#A64F2B] transition-colors">
                  {item.title}
                </p>
                <p className="font-handwritten text-base text-[#6F625A] mt-0.5 m-0">
                  {item.caption}
                </p>
              </button>
            );
          })}
        </div>

        <DemoNotice>{GALLERY_NOTICE}</DemoNotice>
      </div>

      <GalleryLightbox
        items={visibleItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={() =>
          setLightboxIndex((i) => (i - 1 + visibleItems.length) % visibleItems.length)
        }
        onNext={() =>
          setLightboxIndex((i) => (i + 1) % visibleItems.length)
        }
      />
    </section>
  );
}
