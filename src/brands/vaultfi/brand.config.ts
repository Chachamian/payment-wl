import type { BrandConfig } from '@/brands/types';

export const vaultfiConfig: BrandConfig = {
  id: 'vaultfi',
  name: 'VaultFi',
  theme: {
    primaryColor:   '#15803d',   // forest green
    secondaryColor: '#14532d',   // deep green
    accentColor:    '#d97706',   // amber gold
    bgColor:        '#fafaf7',   // warm off-white
    surfaceColor:   '#ffffff',
    textColor:      '#1c1917',   // warm almost-black
    mutedColor:     '#d6d3d1',   // stone-300
    fontFamily:     "'Georgia', serif",
    borderRadius:   '0.25rem',
    logoText:       'VaultFi',
    logoIcon:       '◈',
  },
  layout: 'split',
};
