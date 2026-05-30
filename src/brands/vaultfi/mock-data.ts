// Raw format: deeply nested { meta, financial, entries[] }, dates as Unix timestamps
export interface VaultRawEntry {
  ref: string;
  financial: {
    gross_amount: number;   // in minor units (cents)
    iso_currency: string;
    flow: 'IN' | 'OUT';
    state: 'CLEARED' | 'UNCLEARED' | 'DECLINED' | 'CANCELLED';
  };
  meta: {
    unix_ts: number;        // Unix timestamp seconds
    narrative: string;
    entity?: string;
  };
}

export interface VaultRawData {
  client: {
    profile: { client_id: string; display_name: string; contact_email: string };
    vault: {
      cleared:   { amount: number; currency: string };
      in_transit: { amount: number; currency: string };
    };
  };
  ledger_entries: VaultRawEntry[];
}

export const vaultRawData: VaultRawData = {
  client: {
    profile: {
      client_id:    'vf-9921',
      display_name: 'Sebastian Hartmann',
      contact_email: 's.hartmann@vaultfi.com',
    },
    vault: {
      cleared:    { amount: 512000000, currency: 'EUR' }, // in cents → €5 120 000
      in_transit: { amount: 8750000,   currency: 'EUR' }, // → €87 500
    },
  },
  ledger_entries: [
    { ref: 'vf-e001', financial: { gross_amount: 25000000, iso_currency: 'EUR', flow: 'IN',  state: 'CLEARED'   }, meta: { unix_ts: 1748390400, narrative: 'Portfolio dividend payout',  entity: 'BlackRock ETF' } },
    { ref: 'vf-e002', financial: { gross_amount:  8750000, iso_currency: 'EUR', flow: 'OUT', state: 'UNCLEARED' }, meta: { unix_ts: 1748304000, narrative: 'Wire to custody account',   entity: 'Deutsche Bank' } },
    { ref: 'vf-e003', financial: { gross_amount: 75000000, iso_currency: 'EUR', flow: 'IN',  state: 'CLEARED'   }, meta: { unix_ts: 1748131200, narrative: 'Private equity commitment', entity: 'Sequoia Capital' } },
    { ref: 'vf-e004', financial: { gross_amount:  3500000, iso_currency: 'EUR', flow: 'OUT', state: 'DECLINED'  }, meta: { unix_ts: 1747958400, narrative: 'FX conversion attempt',     entity: undefined } },
    { ref: 'vf-e005', financial: { gross_amount: 12000000, iso_currency: 'EUR', flow: 'OUT', state: 'CLEARED'   }, meta: { unix_ts: 1747612800, narrative: 'Management fee Q2',          entity: undefined } },
    { ref: 'vf-e006', financial: { gross_amount: 40000000, iso_currency: 'EUR', flow: 'IN',  state: 'CLEARED'   }, meta: { unix_ts: 1747440000, narrative: 'Client capital injection',   entity: 'Müller Family Office' } },
    { ref: 'vf-e007', financial: { gross_amount:  5000000, iso_currency: 'EUR', flow: 'IN',  state: 'CANCELLED' }, meta: { unix_ts: 1747094400, narrative: 'Bond coupon (reversed)',    entity: 'ECB Bond Fund' } },
    { ref: 'vf-e008', financial: { gross_amount:  9000000, iso_currency: 'EUR', flow: 'OUT', state: 'CLEARED'   }, meta: { unix_ts: 1746921600, narrative: 'Regulatory compliance levy', entity: 'BaFin' } },
  ],
};
