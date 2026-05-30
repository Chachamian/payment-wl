import type { BrandAdapter } from '@/brands/types';
import type { CanonicalDashboardData, TransactionStatus } from '@/core/types';
import type { ZenRawData } from './mock-data';

const CODE_MAP: Record<string, TransactionStatus> = {
  ok:   'completed',
  pend: 'pending',
  fail: 'failed',
  ret:  'refunded',
};

export const zenAdapter: BrandAdapter<ZenRawData> = (raw) => ({
  user: {
    id:    raw.userInfo.userId,
    name:  raw.userInfo.nickname,
    email: raw.userInfo.emailAddr,
  },
  balance: {
    available_cents: Math.round(raw.wallet.balanceDollars * 100),
    pending_cents:   Math.round(raw.wallet.pendingDollars * 100),
    currency:        raw.wallet.ccy,
  },
  transactions: raw.txnList.map((t) => ({
    id:           t.txnId,
    amount_cents: Math.round(t.amountDollars * 100),
    currency:     t.currencyCode,
    status:       CODE_MAP[t.statusCode] ?? 'pending',
    direction:    t.type === 'receive' ? 'credit' : 'debit',
    timestamp:    t.isoPts,
    description:  t.note,
    counterparty: t.fromTo,
  })),
});
