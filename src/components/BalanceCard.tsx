'use client';
import { formatCents } from '@/core/engine';
import type { RegionComponentProps } from '@/layout-engine/types';

export default function BalanceCard({ data, theme }: RegionComponentProps) {
  const { balance } = data;
  return (
    <div
      className="rounded-xl p-6 flex flex-col gap-4 h-full"
      style={{ backgroundColor: theme.surfaceColor, color: theme.textColor }}
    >
      <p className="text-xs font-semibold uppercase tracking-widest opacity-50">Balance</p>
      <div>
        <p className="text-3xl font-bold" style={{ color: theme.primaryColor }}>
          {formatCents(balance.available_cents, balance.currency)}
        </p>
        <p className="text-xs mt-1 opacity-50">Available</p>
      </div>
      <div
        className="rounded-lg px-4 py-3"
        style={{ backgroundColor: theme.bgColor }}
      >
        <p className="text-sm font-medium">
          {formatCents(balance.pending_cents, balance.currency)}
        </p>
        <p className="text-xs opacity-50">Pending</p>
      </div>
    </div>
  );
}
