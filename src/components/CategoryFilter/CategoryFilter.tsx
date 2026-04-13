import type React from 'react';
import { ICON_CATEGORIES } from '@/data/iconRegistry';
import './CategoryFilter.css';

interface CategoryFilterProps {
  active: string;
  onChange: (id: string) => void;
}

export function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <div className="category-filter">
      {ICON_CATEGORIES.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => onChange(category.id)}
          className={`cat-pill glass-card ${active === category.id ? 'active' : ''}`}
          style={{ '--pill-color': category.color } as React.CSSProperties}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}
