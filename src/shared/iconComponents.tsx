/**
 * DATEC ICONS — Preview Adapters
 * ─────────────────────────────────────────────────────────────────
 * Este archivo mapea el nombre del componente a su SVG de preview.
 *
 * CUANDO INSTALES TU LIB:
 *   1. npm install datec-icons  (o el nombre real de tu paquete)
 *   2. Importa los componentes reales:
 *      import { IconLayoutLeft, IconActivity, ... } from 'datec-icons'
 *   3. Reemplaza las entradas de ICON_COMPONENTS con los componentes reales.
 *
 * Por ahora cada entrada es un componente React que renderiza
 * un SVG de placeholder con la misma firma que tus iconos reales.
 * ─────────────────────────────────────────────────────────────────
 */

import { IconLayoutLeft as ILL } from '@iber-chambi/tick-icons';

import type React from 'react';

export interface IconBaseProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  customSize?: number;
  color?: string;
  strokeWidth?: number;
  rotate?: 0 | 90 | 180 | 270;
  mirror?: boolean;
  opacity?: number;
  className?: string;
  style?: React.CSSProperties;
  title?: string;
  testId?: string;
}

const SIZE_MAP: Record<string, number> = {
  xs: 12,
  sm: 16,
  md: 24,
  lg: 32,
  xl: 48,
};

function resolveIconSize(size: string, customSize?: number): number {
  return customSize ?? SIZE_MAP[size] ?? 24;
}

function buildSvgStyle(
  opts: { rotate: number; mirror: boolean; opacity?: number },
  extra?: React.CSSProperties,
): React.CSSProperties {
  const transforms: string[] = [];
  if (opts.rotate) transforms.push(`rotate(${opts.rotate}deg)`);
  if (opts.mirror) transforms.push('scaleX(-1)');
  return {
    ...extra,
    ...(transforms.length ? { transform: transforms.join(' ') } : {}),
    ...(opts.opacity !== undefined ? { opacity: opts.opacity } : {}),
  };
}

// ── Base wrapper ─────────────────────────────────────────────────
function SvgBase({
  size = 'md',
  customSize,
  color = 'currentColor',
  strokeWidth = 2,
  rotate = 0,
  mirror = false,
  opacity,
  className,
  style,
  title,
  testId,
  children,
}: IconBaseProps & { children: React.ReactNode }) {
  const resolvedSize = resolveIconSize(size, customSize);
  const computedStyle = buildSvgStyle({ rotate, mirror, opacity }, style);
  return (
    <svg
      width={resolvedSize}
      height={resolvedSize}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={computedStyle}
      data-testid={testId}
      aria-hidden={!title}
      aria-label={title}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {title && <title>{title}</title>}
      {children}
    </svg>
  );
}

// ── Icon definitions ─────────────────────────────────────────────
// TODO: Replace these mocks with your real lib imports

export const IconLayoutLeft = (p: IconBaseProps) => (
  <ILL {...p} />
);
IconLayoutLeft.displayName = 'IconLayoutLeft';

export const IconLayoutRight = (p: IconBaseProps) => (
  <SvgBase {...p}>
    <path d="M15 3V21M7.8 3H16.2C17.88 3 18.72 3 19.36 3.33C19.93 3.61 20.39 4.07 20.67 4.64C21 5.28 21 6.12 21 7.8V16.2C21 17.88 21 18.72 20.67 19.36C20.39 19.93 19.93 20.39 19.36 20.67C18.72 21 17.88 21 16.2 21H7.8C6.12 21 5.28 21 4.64 20.67C4.07 20.39 3.61 19.93 3.33 19.36C3 18.72 3 17.88 3 16.2V7.8C3 6.12 3 5.28 3.33 4.64C3.61 4.07 4.07 3.61 4.64 3.33C5.28 3 6.12 3 7.8 3Z" />
  </SvgBase>
);
IconLayoutRight.displayName = 'IconLayoutRight';
// ── Component map ────────────────────────────────────────────────
// Registra aquí cada componente para que la landing pueda buscarlo por nombre.
export const ICON_COMPONENTS: Record<string, React.FC<IconBaseProps>> = {
  IconLayoutLeft,
  IconLayoutRight,
};
