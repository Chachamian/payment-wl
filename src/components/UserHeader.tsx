'use client';
import type { RegionComponentProps } from '@/layout-engine/types';

export default function UserHeader({ data, theme }: RegionComponentProps) {
  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-lg"
      style={{ backgroundColor: theme.surfaceColor, color: theme.textColor }}
    >
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
        style={{ backgroundColor: theme.primaryColor, color: '#fff' }}
      >
        {data.user.name.charAt(0).toUpperCase()}
      </div>
      <div>
        <p className="font-semibold text-sm leading-tight">{data.user.name}</p>
        <p className="text-xs opacity-60">{data.user.email}</p>
      </div>
    </div>
  );
}
