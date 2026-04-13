import { useParams, Link } from '@tanstack/react-router';
import type React from 'react';
import { useState } from 'react';
import { ICON_REGISTRY, getCategoryMeta } from '@/data/iconRegistry';
import { useClipboard } from '@/shared/hooks/useClipboard';
import { ICON_COMPONENTS } from '@/shared/iconComponents';
import type { IconBaseProps } from '@/shared/iconComponents';
import { buildTagCode } from '@/shared/utils/buildTagCode';
import './IconDetail.css';

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
const ROTATIONS = [0, 90, 180, 270] as const;

export const IconDetailPage: React.FC = () => {
  const { component } = useParams({ from: '/icon/$component' });

  const entry = ICON_REGISTRY.find((i) => i.component === component);
  const IconComponent = ICON_COMPONENTS[component];
  const categoryMeta = entry ? getCategoryMeta(entry.category) : null;

  const [props, setProps] = useState<IconBaseProps>({
    size: 'lg',
    color: 'currentColor',
    strokeWidth: 2,
    rotate: 0,
    mirror: false,
    opacity: 1,
  });

  const { copied, copy } = useClipboard();
  const { copied: copiedImport, copy: copyImport } = useClipboard();

  const tagCode = buildTagCode({ component, ...props });
  const importCode = `import { ${component} } from 'datec-icons';`;

  function update<K extends keyof IconBaseProps>(key: K, value: IconBaseProps[K]) {
    setProps((prev) => ({ ...prev, [key]: value }));
  }

  if (!entry || !IconComponent) {
    return (
      <div className="detail-not-found">
        <span className="not-found-glyph">◈</span>
        <p>Icon <code>{component}</code> not found.</p>
        <Link to="/" className="back-link">← Back to explorer</Link>
      </div>
    );
  }

  return (
    <div className="detail-page fade-up">
      {/* ── Breadcrumb ── */}
      <div className="detail-breadcrumb">
        <Link to="/" className="breadcrumb-link">Explorer</Link>
        <span className="breadcrumb-sep">/</span>
        <span
          className="breadcrumb-cat"
          style={{ color: categoryMeta?.color }}
        >
          {categoryMeta?.label}
        </span>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-current">{entry.name}</span>
      </div>

      <div className="detail-layout">
        {/* ── Left: preview + code ── */}
        <aside className="detail-left">
          {/* Preview card */}
          <div className="preview-card glass">
            <div
              className="preview-canvas"
              style={{ opacity: (props.opacity as number) ?? 1 }}
            >
              <IconComponent {...props} />
            </div>
            <div className="preview-info">
              <h1 className="detail-title">{entry.name}</h1>
              {categoryMeta && (
                <span
                  className="detail-badge"
                  style={{ '--badge-color': categoryMeta.color } as React.CSSProperties}
                >
                  {categoryMeta.label}
                </span>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="detail-desc">{entry.description}</p>

          {/* Tags */}
          <div className="detail-tags">
            {entry.tags.map((tag) => (
              <span key={tag} className="detail-tag">{tag}</span>
            ))}
          </div>

          {/* Import code */}
          <div className="code-block glass">
            <div className="code-block-header">
              <span className="code-block-label">Import</span>
              <button
                className={`code-copy-btn ${copiedImport ? 'copied' : ''}`}
                onClick={() => copyImport(importCode)}
              >
                {copiedImport ? '✓ Copied' : 'Copy'}
              </button>
            </div>
            <pre className="code-block-body"><code>{importCode}</code></pre>
          </div>

          {/* Tag code */}
          <div className="code-block glass">
            <div className="code-block-header">
              <span className="code-block-label">Usage</span>
              <button
                className={`code-copy-btn ${copied ? 'copied' : ''}`}
                onClick={() => copy(tagCode)}
              >
                {copied ? '✓ Copied' : 'Copy'}
              </button>
            </div>
            <pre className="code-block-body"><code>{tagCode}</code></pre>
          </div>
        </aside>

        {/* ── Right: props playground ── */}
        <section className="detail-right">
          <div className="playground glass">
            <h2 className="playground-title">Props Playground</h2>

            {/* Size */}
            <div className="prop-group">
              <label className="prop-label">size</label>
              <div className="prop-options">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    className={`prop-btn ${props.size === s ? 'active' : ''}`}
                    onClick={() => update('size', s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div className="prop-group">
              <label className="prop-label">color</label>
              <div className="prop-color-row">
                <input
                  type="color"
                  className="prop-color-picker"
                  value={props.color === 'currentColor' ? '#5b8fff' : props.color as string}
                  onChange={(e) => update('color', e.target.value)}
                />
                <input
                  type="text"
                  className="prop-text-input"
                  value={props.color as string}
                  onChange={(e) => update('color', e.target.value)}
                  placeholder="currentColor"
                />
                <button
                  className="prop-reset-btn"
                  onClick={() => update('color', 'currentColor')}
                  title="Reset to currentColor"
                >
                  ↺
                </button>
              </div>
            </div>

            {/* strokeWidth */}
            <div className="prop-group">
              <label className="prop-label">
                strokeWidth
                <span className="prop-value-badge">{props.strokeWidth}</span>
              </label>
              <input
                type="range"
                className="prop-range"
                min={0.5}
                max={6}
                step={0.5}
                value={props.strokeWidth as number}
                onChange={(e) => update('strokeWidth', parseFloat(e.target.value))}
              />
              <div className="range-labels">
                <span>0.5</span><span>6</span>
              </div>
            </div>

            {/* opacity */}
            <div className="prop-group">
              <label className="prop-label">
                opacity
                <span className="prop-value-badge">{props.opacity}</span>
              </label>
              <input
                type="range"
                className="prop-range"
                min={0}
                max={1}
                step={0.05}
                value={props.opacity as number}
                onChange={(e) => update('opacity', parseFloat(e.target.value))}
              />
              <div className="range-labels">
                <span>0</span><span>1</span>
              </div>
            </div>

            {/* rotate */}
            <div className="prop-group">
              <label className="prop-label">rotate</label>
              <div className="prop-options">
                {ROTATIONS.map((r) => (
                  <button
                    key={r}
                    className={`prop-btn ${props.rotate === r ? 'active' : ''}`}
                    onClick={() => update('rotate', r)}
                  >
                    {r}°
                  </button>
                ))}
              </div>
            </div>

            {/* mirror */}
            <div className="prop-group prop-group-inline">
              <label className="prop-label">mirror</label>
              <button
                className={`prop-toggle ${props.mirror ? 'active' : ''}`}
                onClick={() => update('mirror', !props.mirror)}
                role="switch"
                aria-checked={!!props.mirror}
              >
                <span className="toggle-thumb" />
              </button>
            </div>

            {/* customSize */}
            <div className="prop-group">
              <label className="prop-label">customSize (px)</label>
              <div className="prop-color-row">
                <input
                  type="number"
                  className="prop-text-input"
                  min={8}
                  max={128}
                  step={2}
                  value={props.customSize ?? ''}
                  placeholder="overrides size"
                  onChange={(e) =>
                    update('customSize', e.target.value ? parseInt(e.target.value) : undefined)
                  }
                />
                {props.customSize !== undefined && (
                  <button
                    className="prop-reset-btn"
                    onClick={() => update('customSize', undefined)}
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* title */}
            <div className="prop-group">
              <label className="prop-label">title (a11y)</label>
              <input
                type="text"
                className="prop-text-input full"
                value={props.title ?? ''}
                placeholder="Accessible label"
                onChange={(e) => update('title', e.target.value || undefined)}
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
