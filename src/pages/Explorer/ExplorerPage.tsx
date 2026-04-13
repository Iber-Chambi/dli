import type React from 'react';
import { useState, useMemo } from 'react';
import { CategoryFilter } from '@/components/CategoryFilter/CategoryFilter';
import { IconCard } from '@/components/IconCard/IconCard';
import { SearchBar } from '@/components/IconSearch/SearchBar';
import { searchIcons, ICON_CATEGORIES } from '@/data/iconRegistry';
import './ExplorerPage.css';

export const ExplorerPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const results = useMemo(
    () => searchIcons(query, activeCategory),
    [query, activeCategory],
  );

  return (
    <div className="explorer-page">
      {/* ── Hero ── */}
      <div className="hero fade-up">
        <div className="hero-eyebrow">
          <span className="hero-dot" />
          Library icons
        </div>
        <h1 className="hero-title2">
          d<em>Icons</em>
        </h1>
        <p className="hero-sub">
          A consistent, customizable icon library built for React.
          Each icon follows the same props API — ready to drop into any project.
        </p>
        <div className="hero-stats glass">
          <div className="hero-stat">
            <span className="stat-num">{results.length}+</span>
            <span className="stat-label">Icons</span>
          </div>
          <div className="hero-divider" />
          <div className="hero-stat">
            <span className="stat-num">{ICON_CATEGORIES.filter(c => c.id !== 'all').length}</span>
            <span className="stat-label">Categories</span>
          </div>
          <div className="hero-divider" />
          <div className="hero-stat">
            <span className="stat-num">9</span>
            <span className="stat-label">Props</span>
          </div>
        </div>
      </div>

      {/* ── Controls ── */}
      <div className="explorer-controls fade-up" style={{ animationDelay: '80ms' }}>
        <SearchBar
          value={query}
          onChange={setQuery}
          count={results.length}
        />
        <CategoryFilter
          active={activeCategory}
          onChange={(id) => {
            setActiveCategory(id);
          }}
        />
      </div>
      {/* ── Grid ── */}
      {results.length > 0 ? (
        <div className="icon-grid fade-up" style={{ animationDelay: '140ms' }}>
          {results.map((icon, i) => (
            <IconCard
              key={icon.component}
              icon={icon}
              style={{ animationDelay: `${140 + i * 28}ms` }}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state fade-up">
          <span className="empty-glyph">◈</span>
          <p className="empty-title">No icons found</p>
          <p className="empty-sub">Try a different keyword or category.</p>
          <button
            className="empty-reset glass-card"
            onClick={() => { setQuery(''); setActiveCategory('all'); }}
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
};
