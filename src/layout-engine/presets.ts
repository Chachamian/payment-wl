import type { LayoutSpec } from './types';

const dashboardNav = [
  { label: 'Dashboard', href: '' },
  { label: 'Settings', href: '/settings' },
];

export const presets: Record<string, LayoutSpec> = {
  sidebar: {
    nav: { position: 'left', items: dashboardNav },
    compose: 'grid',
    columns: 4,
    density: 'default',
    regions: [
      { id: 'user-header', colSpan: 4 },
      { id: 'balance',     colSpan: 1 },
      { id: 'transactions', colSpan: 3 },
      { id: 'settings',    colSpan: 4 },
    ],
  },

  'cards-top': {
    nav: { position: 'top', items: dashboardNav },
    compose: 'grid',
    columns: 3,
    density: 'default',
    regions: [
      { id: 'user-header',  colSpan: 3 },
      { id: 'quick-stats',  colSpan: 3 },
      { id: 'balance',      colSpan: 1 },
      { id: 'transactions', colSpan: 2 },
      { id: 'settings',     colSpan: 3 },
    ],
  },

  split: {
    nav: { position: 'top', items: dashboardNav },
    compose: 'grid',
    columns: 5,
    density: 'spacious',
    regions: [
      { id: 'user-header',  colSpan: 5 },
      { id: 'balance',      colSpan: 2 },
      { id: 'transactions', colSpan: 3 },
      { id: 'settings',     colSpan: 5 },
    ],
  },

  'minimal-topnav': {
    nav: { position: 'top', items: dashboardNav },
    compose: 'flex-col',
    density: 'spacious',
    regions: [
      { id: 'user-header',  order: 1 },
      { id: 'balance',      order: 2 },
      { id: 'transactions', order: 3 },
      { id: 'settings',     order: 4 },
    ],
  },

  stacked: {
    nav: { position: 'none', items: dashboardNav },
    compose: 'flex-col',
    density: 'compact',
    regions: [
      { id: 'user-header',  order: 1 },
      { id: 'balance',      order: 2 },
      { id: 'quick-stats',  order: 3 },
      { id: 'transactions', order: 4 },
      { id: 'settings',     order: 5 },
    ],
  },
};

export function resolveLayout(spec: LayoutSpec | string): LayoutSpec {
  if (typeof spec === 'string') {
    const preset = presets[spec];
    if (!preset) throw new Error(`Unknown layout preset: "${spec}". Add it to presets.ts or pass a full LayoutSpec.`);
    return preset;
  }
  return spec;
}
