import type { BrandAdapter } from '@/brands/types';
import type { CanonicalDashboardData, TransactionStatus } from '@/core/types';
import type { VaultRawData } from './mock-data';

const STATE_MAP: Record<string, TransactionStatus> = {
  CLEARED:   'completed',
  UNCLEARED: 'pending',
  DECLINED:  'failed',
  CANCELLED: 'refunded',
};

export const vaultAdapter: BrandAdapter<VaultRawData> = (raw) => ({
  user: {
    id:    raw.client.profile.client_id,
    name:  raw.client.profile.display_name,
    email: raw.client.profile.contact_email,
  },
  balance: {
    available_cents: raw.client.vault.cleared.amount,
    pending_cents:   raw.client.vault.in_transit.amount,
    currency:        raw.client.vault.cleared.currency,
  },
  transactions: raw.ledger_entries.map((e) => ({
    id:           e.ref,
    amount_cents: e.financial.gross_amount,
    currency:     e.financial.iso_currency,
    status:       STATE_MAP[e.financial.state] ?? 'pending',
    direction:    e.financial.flow === 'IN' ? 'credit' : 'debit',
    timestamp:    new Date(e.meta.unix_ts * 1000).toISOString(),
    description:  e.meta.narrative,
    counterparty: e.meta.entity,
  })),
});
