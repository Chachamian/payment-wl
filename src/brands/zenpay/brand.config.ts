import type { BrandConfig } from '@/brands/types';

export const zenpayConfig: BrandConfig = {
  id: 'zenpay',
  name: 'ZenPay',
  theme: {
    primaryColor:   '#7c3aed',   // violet-700
    secondaryColor: '#5b21b6',   // violet-800
    accentColor:    '#a78bfa',   // violet-400
    bgColor:        '#f5f3ff',   // violet-50
    surfaceColor:   '#ffffff',
    textColor:      '#1e1b4b',   // indigo-950
    mutedColor:     '#ddd6fe',   // violet-200
    fontFamily:     "'DM Sans', 'Helvetica Neue', sans-serif",
    borderRadius:   '1rem',
    logoText:       'ZenPay',
    logoIcon:       '◎',
  },
  layout: 'stacked',
};
