'use client';
import Link from 'next/link';
import { resolveLayout } from './presets';
import { getRegionComponent } from './regionRegistry';
import type { LayoutSpec, RegionSpec } from './types';
import type { BrandTheme } from '@/brands/types';
import type { CanonicalDashboardData } from '@/core/types';

interface Props {
  layoutSpec: LayoutSpec | string;
  theme: BrandTheme;
  data: CanonicalDashboardData;
  brandId: string;
  page: 'dashboard' | 'settings';
}

function densityClass(density: LayoutSpec['density']): string {
  return { compact: 'gap-3 p-3', default: 'gap-5 p-5', spacious: 'gap-8 p-8' }[density];
}

function RegionRenderer({ spec, theme, data }: { spec: RegionSpec; theme: BrandTheme; data: CanonicalDashboardData }) {
  const Component = spec.component ?? getRegionComponent(spec.id);
  if (!Component) return <div className="opacity-30 text-xs p-4">Unknown region: {spec.id}</div>;
  return <Component data={data} theme={theme} props={spec.props} />;
}

export default function LayoutEngine({ layoutSpec, theme, data, brandId, page }: Props) {
  const layout  = resolveLayout(layoutSpec);
  const gap     = densityClass(layout.density);
  const isSettings = page === 'settings';

  // Filter regions for current page
  const pageRegions = isSettings
    ? layout.regions.filter((r) => r.id === 'settings')
    : layout.regions.filter((r) => r.id !== 'settings');

  const navItems = layout.nav.items.map((item) => ({
    ...item,
    href: `/${brandId}${item.href}`,
  }));
  const activePath = `/${brandId}${isSettings ? '/settings' : ''}`;

  return (
    <div
      className="min-h-screen flex"
      style={{ backgroundColor: theme.bgColor, color: theme.textColor, fontFamily: theme.fontFamily }}
    >
      {/* LEFT SIDEBAR NAV */}
      {layout.nav.position === 'left' && (
        <nav
          className="w-52 shrink-0 flex flex-col gap-1 px-3 py-5"
          style={{ backgroundColor: theme.surfaceColor, borderRight: `1px solid ${theme.mutedColor}30` }}
        >
          <div className="flex items-center gap-2 px-2 mb-6">
            {theme.logoIcon && <span className="text-2xl">{theme.logoIcon}</span>}
            <span className="font-bold text-base" style={{ color: theme.primaryColor }}>
              {theme.logoText}
            </span>
          </div>
          {navItems.map((item) => {
            const active = activePath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                style={{
                  backgroundColor: active ? theme.primaryColor : 'transparent',
                  color: active ? '#fff' : theme.textColor,
                  opacity: active ? 1 : 0.7,
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        {/* TOP NAV */}
        {layout.nav.position === 'top' && (
          <header
            className="flex items-center gap-6 px-6 py-4 shrink-0"
            style={{ backgroundColor: theme.surfaceColor, borderBottom: `1px solid ${theme.mutedColor}30` }}
          >
            <div className="flex items-center gap-2 mr-4">
              {theme.logoIcon && <span className="text-xl">{theme.logoIcon}</span>}
              <span className="font-bold" style={{ color: theme.primaryColor }}>{theme.logoText}</span>
            </div>
            {navItems.map((item) => {
              const active = activePath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium transition-opacity pb-0.5"
                  style={{
                    color: active ? theme.primaryColor : theme.textColor,
                    borderBottom: active ? `2px solid ${theme.primaryColor}` : '2px solid transparent',
                    opacity: active ? 1 : 0.6,
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </header>
        )}

        {/* STACKED NAV (mobile-first, appears inline at top) */}
        {layout.nav.position === 'none' && (
          <header
            className="flex items-center justify-between px-4 py-3 shrink-0"
            style={{ backgroundColor: theme.primaryColor }}
          >
            <div className="flex items-center gap-2">
              {theme.logoIcon && <span className="text-xl">{theme.logoIcon}</span>}
              <span className="font-bold text-white">{theme.logoText}</span>
            </div>
            <div className="flex gap-3">
              {navItems.map((item) => {
                const active = activePath === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm font-medium text-white transition-opacity"
                    style={{ opacity: active ? 1 : 0.65 }}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </header>
        )}

        {/* CONTENT AREA */}
        <main className={`flex-1 ${gap}`}>
          {layout.compose === 'flex-col' && (
            <div
              className="flex flex-col"
              style={{ gap: 'inherit' }}
            >
              {[...pageRegions]
                .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
                .map((spec) => (
                  <RegionRenderer key={spec.id} spec={spec} theme={theme} data={data} />
                ))}
            </div>
          )}

          {layout.compose === 'flex-row' && (
            <div className="flex flex-wrap" style={{ gap: 'inherit' }}>
              {pageRegions.map((spec) => (
                <RegionRenderer key={spec.id} spec={spec} theme={theme} data={data} />
              ))}
            </div>
          )}

          {layout.compose === 'grid' && (
            <div
              className="grid"
              style={{
                gridTemplateColumns: `repeat(${layout.columns ?? 4}, minmax(0, 1fr))`,
                gap: 'inherit',
              }}
            >
              {pageRegions.map((spec) => (
                <div
                  key={spec.id}
                  style={{
                    gridColumn: spec.colSpan ? `span ${spec.colSpan}` : undefined,
                    gridRow:    spec.rowSpan ? `span ${spec.rowSpan}` : undefined,
                  }}
                >
                  <RegionRenderer spec={spec} theme={theme} data={data} />
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
