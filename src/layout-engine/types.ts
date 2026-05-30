import type { ComponentType } from 'react';
import type { CanonicalDashboardData } from '@/core/types';
import type { BrandTheme } from '@/brands/types';

export type NavPosition = 'left' | 'top' | 'none';
export type ComposeMode = 'grid' | 'flex-col' | 'flex-row';
export type Density = 'compact' | 'default' | 'spacious';

// Built-in region identifiers — open string so custom regions are allowed
export type BuiltinRegion = 'user-header' | 'balance' | 'transactions' | 'settings' | 'quick-stats';
export type RegionId = BuiltinRegion | string;

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}

export interface RegionSpec {
  id: RegionId;
  // col/row span for grid compose mode
  colSpan?: number;
  rowSpan?: number;
  // flex order
  order?: number;
  // extra props forwarded to the region component
  props?: Record<string, unknown>;
  // inline custom component (overrides the built-in registry lookup)
  component?: ComponentType<RegionComponentProps>;
}

export interface LayoutSpec {
  nav: {
    position: NavPosition;
    items: NavItem[];
  };
  compose: ComposeMode;
  // columns count for grid mode
  columns?: number;
  density: Density;
  regions: RegionSpec[];
}

// Props that every region component receives from the engine
export interface RegionComponentProps {
  data: CanonicalDashboardData;
  theme: BrandTheme;
  props?: Record<string, unknown>;
}
