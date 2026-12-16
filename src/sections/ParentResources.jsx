import React, { useState } from 'react';
import {
  ARTICLE_CATEGORIES,
  PARENT_ARTICLES,
  PARENT_ARTICLES_NOTICE,
} from '../data/parentArticles';
import SectionHeading from '../components/SectionHeading';
import CategoryTabs from '../components/CategoryTabs';
import ParentArticleCard from '../components/ParentArticleCard';
import ParentArticleDialog from '../components/ParentArticleDialog';
import DemoNotice from '../components/DemoNotice';

export default function ParentResources() {
  const [activeCategory, setActiveCategory] = useState('All Articles');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const filtered =
    activeCategory === 'All Articles'
      ? PARENT_ARTICLES
      : PARENT_ARTICLES.filter((a) => a.category === activeCategory);

  const featuredArticle = filtered.find((a) => a.featured) || filtered[0];
  const restArticles = filtered.filter((a) => a.id !== featuredArticle?.id);

  return (
    <section
      id="parent-resources"
      aria-labelledby="parent-resources-heading"
      className="leo-section-pad bg-[#F8F1E4]"
    >
      <div className="leo-container space-y-9">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            id="parent-resources-heading"
            label="25 / PARENT INFORMATION AND LEARNING IDEAS"
            title="Growing Together, at School and at Home."
            description="Little Notes for Grown-Ups—thoughtful reading on playful learning, settling-in, everyday independence and questions to ask when visiting real preschools."
            handwrittenNote="Little Notes for Grown-Ups"
          />
          <div className="shrink-0">
            <CategoryTabs
              items={ARTICLE_CATEGORIES}
              activeId={activeCategory}
              onChange={setActiveCategory}
              ariaLabel="Filter parent resource articles"
            />
          </div>
        </div>

        {featuredArticle && (
          <ParentArticleCard
            article={featuredArticle}
            featured
            onReadMore={setSelectedArticle}
          />
        )}

        {restArticles.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {restArticles.map((art) => (
              <ParentArticleCard
                key={art.id}
                article={art}
                onReadMore={setSelectedArticle}
              />
            ))}
          </div>
        )}

        <DemoNotice>{PARENT_ARTICLES_NOTICE}</DemoNotice>
      </div>

      <ParentArticleDialog
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
    </section>
  );
}
