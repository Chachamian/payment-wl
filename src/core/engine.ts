import type { CanonicalTransaction, TransactionStatus, TransactionDirection } from './types';

export interface TransactionFilter {
  status?: TransactionStatus;
  direction?: TransactionDirection;
  search?: string;
}

export interface SortConfig {
  field: keyof CanonicalTransaction;
  direction: 'asc' | 'desc';
}

export function filterTransactions(
  txns: CanonicalTransaction[],
  filter: TransactionFilter,
): CanonicalTransaction[] {
  return txns.filter((t) => {
    if (filter.status && t.status !== filter.status) return false;
    if (filter.direction && t.direction !== filter.direction) return false;
    if (filter.search) {
      const q = filter.search.toLowerCase();
      if (!t.description.toLowerCase().includes(q) && !t.id.toLowerCase().includes(q)) return false;
    }
    return true;
  });
}

export function sortTransactions(
  txns: CanonicalTransaction[],
  sort: SortConfig,
): CanonicalTransaction[] {
  return [...txns].sort((a, b) => {
    const av = a[sort.field] as string | number;
    const bv = b[sort.field] as string | number;
    const cmp = av < bv ? -1 : av > bv ? 1 : 0;
    return sort.direction === 'asc' ? cmp : -cmp;
  });
}

export function formatCents(cents: number, currency: string): string {
  return (cents / 100).toLocaleString('en-US', { style: 'currency', currency });
}
