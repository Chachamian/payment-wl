// Raw format: snake_case, amount as "1200 USD" string, status as full word, direction via sign
export interface NexusRawTransaction {
  tx_id: string;
  amount_str: string;          // e.g. "1250 USD"
  tx_status: 'SUCCESS' | 'PENDING' | 'FAILED' | 'REVERSED';
  is_inbound: boolean;
  created_at: string;
  memo: string;
  partner_name?: string;
}

export interface NexusRawData {
  account_holder: { uid: string; full_name: string; email_address: string };
  ledger: { cleared_amount_str: string; held_amount_str: string; currency: string };
  transaction_log: NexusRawTransaction[];
}

export const nexusRawData: NexusRawData = {
  account_holder: {
    uid: 'nx-001',
    full_name: 'Alexandra Chen',
    email_address: 'a.chen@nexuspay.io',
  },
  ledger: {
    cleared_amount_str: '84500 USD',
    held_amount_str: '3200 USD',
    currency: 'USD',
  },
  transaction_log: [
    { tx_id: 'nx-t001', amount_str: '12000 USD', tx_status: 'SUCCESS',  is_inbound: true,  created_at: '2026-05-28T14:22:00Z', memo: 'Enterprise license fee',    partner_name: 'Acme Corp' },
    { tx_id: 'nx-t002', amount_str: '3200 USD',  tx_status: 'PENDING',  is_inbound: false, created_at: '2026-05-27T09:10:00Z', memo: 'Cloud infra billing',       partner_name: 'AWS' },
    { tx_id: 'nx-t003', amount_str: '7500 USD',  tx_status: 'SUCCESS',  is_inbound: true,  created_at: '2026-05-25T17:45:00Z', memo: 'API usage revenue',         partner_name: 'TechStart Ltd' },
    { tx_id: 'nx-t004', amount_str: '450 USD',   tx_status: 'FAILED',   is_inbound: false, created_at: '2026-05-23T11:30:00Z', memo: 'SaaS subscription',         partner_name: 'Notion' },
    { tx_id: 'nx-t005', amount_str: '2100 USD',  tx_status: 'SUCCESS',  is_inbound: false, created_at: '2026-05-20T08:00:00Z', memo: 'Platform maintenance fee',  partner_name: undefined },
    { tx_id: 'nx-t006', amount_str: '5000 USD',  tx_status: 'REVERSED', is_inbound: true,  created_at: '2026-05-18T16:22:00Z', memo: 'Chargeback reversal',       partner_name: 'PayHub Inc' },
    { tx_id: 'nx-t007', amount_str: '18000 USD', tx_status: 'SUCCESS',  is_inbound: true,  created_at: '2026-05-15T10:05:00Z', memo: 'Annual contract renewal',   partner_name: 'Global Retail Co' },
    { tx_id: 'nx-t008', amount_str: '950 USD',   tx_status: 'PENDING',  is_inbound: false, created_at: '2026-05-10T13:55:00Z', memo: 'Compliance audit tools',    partner_name: undefined },
  ],
};
