'use client';
import { useState } from 'react';
import { filterTransactions, sortTransactions, formatCents } from '@/core/engine';
import type { RegionComponentProps } from '@/layout-engine/types';
import type { CanonicalTransaction, TransactionStatus } from '@/core/types';

const STATUS_STYLES: Record<TransactionStatus, string> = {
  completed: 'bg-emerald-100 text-emerald-700',
  pending:   'bg-amber-100 text-amber-700',
  failed:    'bg-red-100 text-red-700',
  refunded:  'bg-slate-100 text-slate-600',
};

export default function TransactionTable({ data, theme }: RegionComponentProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<TransactionStatus | ''>('');

  const filtered = filterTransactions(data.transactions, {
    search: search || undefined,
    status: statusFilter || undefined,
  });
  const sorted = sortTransactions(filtered, { field: 'timestamp', direction: 'desc' });

  return (
    <div
      className="rounded-xl flex flex-col gap-3 h-full"
      style={{ color: theme.textColor }}
    >
      {/* Toolbar */}
      <div className="flex flex-wrap gap-2 items-center">
        <input
          type="text"
          placeholder="Search transactions…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 min-w-[160px] text-sm px-3 py-1.5 rounded-lg border outline-none"
          style={{
            backgroundColor: theme.surfaceColor,
            borderColor: theme.mutedColor,
            color: theme.textColor,
          }}
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as TransactionStatus | '')}
          className="text-sm px-3 py-1.5 rounded-lg border outline-none"
          style={{
            backgroundColor: theme.surfaceColor,
            borderColor: theme.mutedColor,
            color: theme.textColor,
          }}
        >
          <option value="">All statuses</option>
          <option value="completed">Completed</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
          <option value="refunded">Refunded</option>
        </select>
      </div>

      {/* Table */}
      <div
        className="rounded-xl overflow-auto"
        style={{ backgroundColor: theme.surfaceColor }}
      >
        <table className="w-full text-sm">
          <thead>
            <tr
              className="text-xs uppercase tracking-wide"
              style={{ borderBottom: `1px solid ${theme.mutedColor}`, opacity: 0.6 }}
            >
              {['Date', 'Description', 'Counterparty', 'Amount', 'Status'].map((h) => (
                <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center opacity-40">No transactions found</td>
              </tr>
            )}
            {sorted.map((t: CanonicalTransaction) => (
              <tr
                key={t.id}
                className="transition-colors"
                style={{ borderBottom: `1px solid ${theme.mutedColor}20` }}
              >
                <td className="px-4 py-3 whitespace-nowrap opacity-60 text-xs">
                  {new Date(t.timestamp).toLocaleDateString('en-GB', {
                    day: '2-digit', month: 'short', year: '2-digit',
                  })}
                </td>
                <td className="px-4 py-3 font-medium">{t.description}</td>
                <td className="px-4 py-3 opacity-60">{t.counterparty ?? '—'}</td>
                <td
                  className="px-4 py-3 font-semibold whitespace-nowrap"
                  style={{ color: t.direction === 'credit' ? '#10b981' : theme.textColor }}
                >
                  {t.direction === 'credit' ? '+' : '-'}{formatCents(t.amount_cents, t.currency)}
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_STYLES[t.status]}`}>
                    {t.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
