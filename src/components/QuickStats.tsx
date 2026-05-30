'use client';
import { formatCents } from '@/core/engine';
import type { RegionComponentProps } from '@/layout-engine/types';

export default function QuickStats({ data, theme }: RegionComponentProps) {
  const { transactions, balance } = data;
  const completed = transactions.filter((t) => t.status === 'completed').length;
  const pending   = transactions.filter((t) => t.status === 'pending').length;
  const totalIn   = transactions
    .filter((t) => t.direction === 'credit' && t.status === 'completed')
    .reduce((s, t) => s + t.amount_cents, 0);

  const stats = [
    { label: 'Completed', value: String(completed) },
    { label: 'Pending',   value: String(pending) },
    { label: 'Total In',  value: formatCents(totalIn, balance.currency) },
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map((s) => (
        <div
          key={s.label}
          className="rounded-xl px-4 py-3"
          style={{ backgroundColor: theme.surfaceColor, color: theme.textColor }}
        >
          <p className="text-xl font-bold" style={{ color: theme.accentColor }}>{s.value}</p>
          <p className="text-xs opacity-50 mt-0.5">{s.label}</p>
        </div>
      ))}
    </div>
  );
}
