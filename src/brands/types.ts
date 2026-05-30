import type { LayoutSpec } from '@/layout-engine/types';
import type { CanonicalDashboardData } from '@/core/types';

export interface BrandTheme {
  primaryColor: string;       // CSS color / Tailwind arbitrary
  secondaryColor: string;
  accentColor: string;
  bgColor: string;
  surfaceColor: string;
  textColor: string;
  mutedColor: string;
  fontFamily?: string;
  borderRadius?: string;      // e.g. '0.5rem'
  logoText: string;           // brand name shown in nav
  logoIcon?: string;          // emoji or short symbol
}

export interface BrandConfig {
  id: string;
  name: string;
  theme: BrandTheme;
  layout: LayoutSpec | string; // preset id OR full spec
}

// Each brand ships one adapter that transforms its raw data into canonical
export type BrandAdapter<TRaw> = (raw: TRaw) => CanonicalDashboardData;
