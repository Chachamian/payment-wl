import type { BrandConfig } from '@/brands/types';

export const nexuspayConfig: BrandConfig = {
  id: 'nexuspay',
  name: 'NexusPay',
  theme: {
    primaryColor:   '#2563eb',   // electric blue
    secondaryColor: '#1e3a5f',   // dark navy
    accentColor:    '#38bdf8',   // sky
    bgColor:        '#0f172a',   // near-black navy
    surfaceColor:   '#1e293b',   // dark slate
    textColor:      '#e2e8f0',   // light slate
    mutedColor:     '#475569',   // slate-600
    fontFamily:     "'Inter', sans-serif",
    borderRadius:   '0.75rem',
    logoText:       'NexusPay',
    logoIcon:       '⬡',
  },
  layout: 'sidebar',
};
