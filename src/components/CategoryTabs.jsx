import React from 'react';

export default function CategoryTabs({ items, activeId, onChange, ariaLabel = 'Categories' }) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex flex-wrap items-center gap-2.5"
    >
      {items.map((item) => {
        const id = typeof item === 'string' ? item : item.id;
        const label = typeof item === 'string' ? item : item.label;
        const isSelected = activeId === id;

        return (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onChange(id)}
            className={`activity-tab-pill ${isSelected ? 'is-active' : ''}`}
          >
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
