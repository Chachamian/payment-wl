export type TransactionStatus = 'pending' | 'completed' | 'failed' | 'refunded';
export type TransactionDirection = 'credit' | 'debit';

export interface CanonicalTransaction {
  id: string;
  amount_cents: number;
  currency: string;
  status: TransactionStatus;
  direction: TransactionDirection;
  timestamp: string; // ISO 8601
  description: string;
  counterparty?: string;
}

export interface CanonicalBalance {
  available_cents: number;
  pending_cents: number;
  currency: string;
}

export interface CanonicalUser {
  id: string;
  name: string;
  email: string;
}

export interface CanonicalDashboardData {
  user: CanonicalUser;
  balance: CanonicalBalance;
  transactions: CanonicalTransaction[];
}
