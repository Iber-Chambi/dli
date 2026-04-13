import type { IconBaseProps } from '@/shared/iconComponents';

interface BuildTagCodeInput extends IconBaseProps {
  component: string;
}

export function buildTagCode({ component, ...props }: BuildTagCodeInput) {
  const entries = Object.entries(props).filter(([, value]) => value !== undefined);

  if (entries.length === 0) {
    return `<${component} />`;
  }

  const attrs = entries
    .map(([key, value]) => {
      if (typeof value === 'string') {
        return `${key}="${value}"`;
      }
      if (typeof value === 'number' || typeof value === 'boolean') {
        return `${key}={${String(value)}}`;
      }
      return `${key}={...}`;
    })
    .join(' ');

  return `<${component} ${attrs} />`;
}
