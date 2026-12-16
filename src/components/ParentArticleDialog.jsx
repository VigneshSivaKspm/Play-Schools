import React from 'react';
import InformationDialog from './InformationDialog';
import DemoNotice from './DemoNotice';
import { PARENT_ARTICLES_NOTICE } from '../data/parentArticles';
import ImageWithFallback from './ImageWithFallback';

export default function ParentArticleDialog({ article, onClose }) {
  if (!article) return null;

  return (
    <InformationDialog
      isOpen={Boolean(article)}
      onClose={onClose}
      title={article.title}
      subtitle={`${article.category} • ${article.readTime}`}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-5">
        <div
          className="rounded-2xl overflow-hidden border border-[#E5DBCC] aspect-[16/9]"
          style={{ backgroundColor: article.bg }}
        >
          <ImageWithFallback
            src={article.image}
            alt={article.alt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-4 text-[15px] sm:text-base text-[#483A33] leading-relaxed">
          {article.content.map((para, idx) => (
            <p key={idx} className="m-0">
              {para}
            </p>
          ))}
        </div>

        <DemoNotice>{PARENT_ARTICLES_NOTICE}</DemoNotice>
      </div>
    </InformationDialog>
  );
}
