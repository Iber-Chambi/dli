import { Link } from '@tanstack/react-router';
import type { CSSProperties } from 'react';
import type { IconEntry } from '@/data/iconRegistry';
import { ICON_COMPONENTS } from '@/shared/iconComponents';
import './IconCard.css';

interface IconCardProps {
  icon: IconEntry;
  style?: CSSProperties;
}

export function IconCard({ icon, style }: IconCardProps) {
  const Icon = ICON_COMPONENTS[icon.component];

  console.log('total de iconos', icon.component, Object.keys(ICON_COMPONENTS).length);

  return (
    <article className="icon-card glass-card fade-up" style={style}>
      <Link
        to="/icon/$component"
        params={{ component: icon.component }}
        className="icon-card-link"
        aria-label={`Open ${icon.name} icon detail`}
      >
        <div className="icon-preview">{Icon ? <Icon /> : <span className="icon-missing">◈</span>}</div>

        <div className="icon-meta">
          <strong className="icon-name">{icon.name}</strong>
          <span className="code-tag">{icon.component}</span>
        </div>
      </Link>
    </article>
  );
}
