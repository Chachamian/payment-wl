import type { ComponentType } from 'react';
import type { RegionComponentProps } from './types';
import UserHeader      from '@/components/UserHeader';
import BalanceCard     from '@/components/BalanceCard';
import QuickStats      from '@/components/QuickStats';
import TransactionTable from '@/components/TransactionTable';
import SettingsView    from '@/components/SettingsView';

// Open registry — add new built-in region types here without touching the engine
const registry: Record<string, ComponentType<RegionComponentProps>> = {
  'user-header':  UserHeader,
  'balance':      BalanceCard,
  'quick-stats':  QuickStats,
  'transactions': TransactionTable,
  'settings':     SettingsView,
};

export function getRegionComponent(id: string): ComponentType<RegionComponentProps> | undefined {
  return registry[id];
}
