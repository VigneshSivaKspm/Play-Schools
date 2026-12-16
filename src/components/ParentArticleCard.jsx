import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';

export default function ParentArticleCard({ article, featured = false, onReadMore }) {
  return (
    <article
      className={`rounded-[28px] border border-[#E5DBCC] bg-[#FFFEFA] overflow-hidden shadow-xs flex flex-col ${
        featured ? 'lg:grid lg:grid-cols-12' : ''
      }`}
    >
      <div
        className={`${
          featured ? 'lg:col-span-5 aspect-[4/3] lg:aspect-auto' : 'aspect-[16/10]'
        } overflow-hidden`}
        style={{ backgroundColor: article.bg }}
      >
        <ImageWithFallback
          src={article.image}
          alt={article.alt}
          className="w-full h-full object-cover"
        />
      </div>

      <div
        className={`${
          featured ? 'lg:col-span-7 p-6 sm:p-8' : 'p-5 sm:p-6'
        } flex flex-col justify-between gap-4 flex-1`}
      >
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="px-3 py-1 rounded-full text-xs font-extrabold"
              style={{ backgroundColor: article.bg, color: article.accent }}
            >
              {article.category}
            </span>
            <span className="text-xs font-bold text-[#6F625A] inline-flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              {article.readTime}
            </span>
          </div>

          <h3
            className={`font-heading font-bold text-[#294A37] m-0 ${
              featured ? 'text-2xl sm:text-3xl' : 'text-xl'
            }`}
          >
            {article.title}
          </h3>
          <p className="text-sm sm:text-[15px] text-[#483A33] leading-relaxed m-0">
            {article.excerpt}
          </p>
        </div>

        <div>
          <button
            type="button"
            onClick={() => onReadMore(article)}
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#426B50] hover:text-[#294A37] hover:underline cursor-pointer"
          >
            <span>Read More</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
