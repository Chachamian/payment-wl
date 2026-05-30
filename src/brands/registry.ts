import type { BrandConfig } from './types';
import type { CanonicalDashboardData } from '@/core/types';

import { nexuspayConfig } from './nexuspay/brand.config';
import { vaultfiConfig }  from './vaultfi/brand.config';
import { zenpayConfig }   from './zenpay/brand.config';

import { nexusAdapter }  from './nexuspay/adapter';
import { vaultAdapter }  from './vaultfi/adapter';
import { zenAdapter }    from './zenpay/adapter';

import { nexusRawData }  from './nexuspay/mock-data';
import { vaultRawData }  from './vaultfi/mock-data';
import { zenRawData }    from './zenpay/mock-data';

interface BrandEntry {
  config: BrandConfig;
  getData: () => CanonicalDashboardData;
}

// To add a new brand: add one entry here. No engine changes needed.
const brandRegistry: Record<string, BrandEntry> = {
  nexuspay: { config: nexuspayConfig, getData: () => nexusAdapter(nexusRawData) },
  vaultfi:  { config: vaultfiConfig,  getData: () => vaultAdapter(vaultRawData) },
  zenpay:   { config: zenpayConfig,   getData: () => zenAdapter(zenRawData) },
};

export function getBrand(id: string): BrandEntry | undefined {
  return brandRegistry[id];
}

export function getAllBrands(): BrandEntry[] {
  return Object.values(brandRegistry);
}

export function getAllBrandIds(): string[] {
  return Object.keys(brandRegistry);
}
