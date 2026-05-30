// Raw format: camelCase, amounts as float dollars, status as short code
export interface ZenRawTransaction {
  txnId: string;
  amountDollars: number;        // float, e.g. 42.50
  currencyCode: string;
  statusCode: 'ok' | 'pend' | 'fail' | 'ret'; // ok=completed, pend=pending, fail=failed, ret=returned
  type: 'receive' | 'send';
  isoPts: string;               // ISO 8601 datetime
  note: string;
  fromTo?: string;
}

export interface ZenRawData {
  userInfo: { userId: string; nickname: string; emailAddr: string };
  wallet: { balanceDollars: number; pendingDollars: number; ccy: string };
  txnList: ZenRawTransaction[];
}

export const zenRawData: ZenRawData = {
  userInfo: {
    userId:    'zen-77b',
    nickname:  'Mia Torres',
    emailAddr: 'mia@zenpay.app',
  },
  wallet: {
    balanceDollars: 1284.50,
    pendingDollars: 37.20,
    ccy: 'GBP',
  },
  txnList: [
    { txnId: 'z001', amountDollars: 120.00, currencyCode: 'GBP', statusCode: 'ok',   type: 'receive', isoPts: '2026-05-29T10:15:00Z', note: 'Freelance design work',    fromTo: 'Oliver Kim' },
    { txnId: 'z002', amountDollars:  37.20, currencyCode: 'GBP', statusCode: 'pend', type: 'send',    isoPts: '2026-05-28T18:30:00Z', note: 'Dinner split',             fromTo: 'Emma Clarke' },
    { txnId: 'z003', amountDollars: 200.00, currencyCode: 'GBP', statusCode: 'ok',   type: 'receive', isoPts: '2026-05-26T09:00:00Z', note: 'Monthly retainer',         fromTo: 'Pixel Studio' },
    { txnId: 'z004', amountDollars:  15.99, currencyCode: 'GBP', statusCode: 'ok',   type: 'send',    isoPts: '2026-05-24T14:22:00Z', note: 'Spotify subscription',     fromTo: undefined },
    { txnId: 'z005', amountDollars:  55.00, currencyCode: 'GBP', statusCode: 'fail', type: 'send',    isoPts: '2026-05-22T12:10:00Z', note: 'Rent top-up (failed)',     fromTo: 'Landlord Portal' },
    { txnId: 'z006', amountDollars: 350.00, currencyCode: 'GBP', statusCode: 'ok',   type: 'receive', isoPts: '2026-05-20T08:45:00Z', note: 'Photography gig payment',  fromTo: 'Sunrise Events' },
    { txnId: 'z007', amountDollars:  12.50, currencyCode: 'GBP', statusCode: 'ret',  type: 'receive', isoPts: '2026-05-17T16:00:00Z', note: 'Refund — cancelled order', fromTo: 'ASOS' },
    { txnId: 'z008', amountDollars:  80.00, currencyCode: 'GBP', statusCode: 'ok',   type: 'send',    isoPts: '2026-05-14T11:30:00Z', note: 'Coworking day pass',       fromTo: 'Work.space LDN' },
  ],
};
