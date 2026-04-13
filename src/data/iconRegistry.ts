/**
 * DATEC ICONS REGISTRY
 * ─────────────────────────────────────────────────────────────────
 * Agrega tus iconos aquí. Cada entrada mapea:
 *   - name:        Nombre legible del icono
 *   - component:   Nombre exacto del componente (debe coincidir con el export)
 *   - category:    Categoría a la que pertenece
 *   - tags:        Palabras clave para búsqueda
 *   - description: Descripción corta del icono
 *
 * Cuando instales "datec-icons" importa los componentes reales en
 * src/shared/iconComponents.ts y reemplaza los mocks SVG de preview.
 * ─────────────────────────────────────────────────────────────────
 */

export interface IconEntry {
  name: string;
  component: string;
  category: string;
  tags: string[];
  description: string;
}

export interface IconCategory {
  id: string;
  label: string;
  color: string;
}

// ── Categorías disponibles ──────────────────────────────────────
export const ICON_CATEGORIES: IconCategory[] = [
  { id: 'all',         label: 'All Icons',    color: '#5b8fff' },
  { id: 'layout',      label: 'Layout',       color: '#a78bfa' },
  // { id: 'navigation',  label: 'Navigation',   color: '#34d399' },
  // { id: 'data',        label: 'Data',         color: '#fbbf24' },
  // { id: 'media',       label: 'Media',        color: '#f472b6' },
  // { id: 'actions',     label: 'Actions',      color: '#60a5fa' },
  // { id: 'status',      label: 'Status',       color: '#fb923c' },
];

// ── Registro de iconos ──────────────────────────────────────────
// 💡 INSTRUCCIÓN: Añade tus iconos aquí. El campo `component`
//    debe coincidir EXACTAMENTE con el displayName del componente.
export const ICON_REGISTRY: IconEntry[] = [
  // ── Layout ───────────────────────────────────────────────────
  {
    name: 'Layout Left',
    component: 'IconLayoutLeft',
    category: 'layout',
    tags: ['layout', 'sidebar', 'panel', 'left', 'split'],
    description: 'Left panel layout icon. Represents a sidebar or left-aligned panel in layout controls.',
  },
  {
    name: 'Layout Right',
    component: 'IconLayoutRight',
    category: 'layout',
    tags: ['layout', 'sidebar', 'panel', 'right', 'split'],
    description: 'Right panel layout icon. Represents a sidebar or right-aligned panel.',
  },
];

// ── Helpers ─────────────────────────────────────────────────────
export function getIconsByCategory(categoryId: string): IconEntry[] {
  if (categoryId === 'all') return ICON_REGISTRY;
  return ICON_REGISTRY.filter((i) => i.category === categoryId);
}

export function searchIcons(query: string, categoryId = 'all'): IconEntry[] {
  const q = query.toLowerCase().trim();
  const pool = getIconsByCategory(categoryId);
  if (!q) return pool;
  return pool.filter(
    (icon) =>
      icon.name.toLowerCase().includes(q) ||
      icon.component.toLowerCase().includes(q) ||
      icon.tags.some((t) => t.includes(q)) ||
      icon.description.toLowerCase().includes(q),
  );
}

export function getCategoryMeta(id: string): IconCategory {
  return ICON_CATEGORIES.find((c) => c.id === id) ?? ICON_CATEGORIES[0];
}
