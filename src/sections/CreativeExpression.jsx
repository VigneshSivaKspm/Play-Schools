import React from 'react';
import {
  CREATIVE_ACTIVITIES,
  ILLUSTRATIVE_ARTWORK_SAMPLES,
} from '../data/creativeActivities';
import SectionHeading from '../components/SectionHeading';
import CreativeActivity from '../components/CreativeActivity';
import OrganicPhotoFrame from '../components/OrganicPhotoFrame';
import DemoNotice from '../components/DemoNotice';

function SampleArtworkVisual({ type }) {
  return (
    <svg viewBox="0 0 220 150" className="w-full h-auto rounded-2xl border border-[#E5DBCC]" role="img" aria-label={`Illustrative sample artwork: ${type}`}>
      <rect width="220" height="150" fill="#FFFEFA" />
      {type === 'collage-sun' && (
        <>
          <circle cx="110" cy="68" r="32" fill="#FFE397" />
          <path d="M0 118 Q110 85 220 118 V150 H0 Z" fill="#DCECC3" />
          <polygon points="48,118 65,92 82,118" fill="#F5B28A" />
          <polygon points="145,118 162,92 179,118" fill="#DDD7F4" />
        </>
      )}
      {type === 'painted-butterfly' && (
        <g transform="translate(110,75)">
          <ellipse cx="-32" cy="-16" rx="28" ry="20" fill="#F5B28A" />
          <ellipse cx="32" cy="-16" rx="28" ry="20" fill="#F5B28A" />
          <ellipse cx="-24" cy="18" rx="20" ry="16" fill="#FFE397" />
          <ellipse cx="24" cy="18" rx="20" ry="16" fill="#FFE397" />
          <rect x="-5" y="-28" width="10" height="58" rx="5" fill="#426B50" />
        </g>
      )}
      {type === 'blossom-tree' && (
        <>
          <rect x="102" y="82" width="16" height="54" rx="5" fill="#A27345" />
          <circle cx="110" cy="62" r="36" fill="#DCECC3" />
          <circle cx="94" cy="54" r="8" fill="#F2CDD4" />
          <circle cx="126" cy="56" r="8" fill="#F5B28A" />
          <circle cx="110" cy="40" r="8" fill="#FFE397" />
          <circle cx="108" cy="72" r="7" fill="#DDD7F4" />
        </>
      )}
    </svg>
  );
}

export default function CreativeExpression() {
  return (
    <section
      id="creative-expression"
      aria-labelledby="creative-heading"
      className="leo-section-pad bg-[#FFF9EF]"
    >
      <div className="leo-container space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5" data-aos="fade-up">
            <SectionHeading
              id="creative-heading"
              label="09 / IMAGINATION HAS NO FINISH LINE"
              title="Messy Hands. Happy Discoveries."
              description="The Little Makers Studio invites children to mix safe washable colours, mould soft clay, dance to joyful rhythms and bring stories to life through puppets and pretend play."
              handwrittenNote="The Little Makers Studio"
            />
          </div>
          <div className="lg:col-span-6" data-aos="fade-up" data-aos-delay="80">
            <OrganicPhotoFrame
              src="/assets/images/creative-learning/art-studio.svg"
              alt="Representative illustration of a sunlit children's art studio table with paints, clay and bunting"
              shape="pebble"
              caption="Age-appropriate materials & supervised creative play"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CREATIVE_ACTIVITIES.map((item, idx) => (
            <CreativeActivity key={item.id} item={item} index={idx} />
          ))}
        </div>

        {/* Mini Gallery of Illustrative Sample Artwork */}
        <div className="rounded-[32px] bg-[#F8F1E4] border border-[#E5DBCC] p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-heading font-bold text-2xl text-[#294A37] m-0">
              Mini Gallery of Illustrative Sample Artwork
            </h3>
            <span className="font-handwritten text-lg text-[#A64F2B]">
              Illustrative studio examples — not actual enrolled pupil work
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ILLUSTRATIVE_ARTWORK_SAMPLES.map((art) => (
              <figure
                key={art.id}
                className="m-0 rounded-3xl bg-[#FFFEFA] border border-[#E5DBCC] p-4 space-y-3"
              >
                <SampleArtworkVisual type={art.type} />
                <figcaption className="space-y-1">
                  <p className="font-heading font-bold text-lg text-[#294A37] m-0">
                    {art.title}
                  </p>
                  <p className="text-xs text-[#6F625A] m-0">{art.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <DemoNotice>
            All displayed creative samples are original illustrative examples designed for this website demonstration, not actual artwork created by enrolled children.
          </DemoNotice>
        </div>
      </div>
    </section>
  );
}
