import type { BrandAdapter } from '@/brands/types';
import type { CanonicalDashboardData, TransactionStatus } from '@/core/types';
import type { NexusRawData } from './mock-data';

function parseAmountCents(amountStr: string): { cents: number; currency: string } {
  const [num, currency] = amountStr.split(' ');
  return { cents: Math.round(parseFloat(num) * 100), currency: currency ?? 'USD' };
}

const STATUS_MAP: Record<string, TransactionStatus> = {
  SUCCESS:  'completed',
  PENDING:  'pending',
  FAILED:   'failed',
  REVERSED: 'refunded',
};

export const nexusAdapter: BrandAdapter<NexusRawData> = (raw) => {
  const { cleared_amount_str, held_amount_str, currency } = raw.ledger;
  const available = parseAmountCents(cleared_amount_str);
  const pending   = parseAmountCents(held_amount_str);

  return {
    user: {
      id:    raw.account_holder.uid,
      name:  raw.account_holder.full_name,
      email: raw.account_holder.email_address,
    },
    balance: {
      available_cents: available.cents,
      pending_cents:   pending.cents,
      currency,
    },
    transactions: raw.transaction_log.map((t) => {
      const { cents, currency: cur } = parseAmountCents(t.amount_str);
      return {
        id:           t.tx_id,
        amount_cents: cents,
        currency:     cur,
        status:       STATUS_MAP[t.tx_status] ?? 'pending',
        direction:    t.is_inbound ? 'credit' : 'debit',
        timestamp:    t.created_at,
        description:  t.memo,
        counterparty: t.partner_name,
      };
    }),
  };
};
