import Link from 'next/link';
import { getAllBrands } from '@/brands/registry';

export default function Home() {
  const brands = getAllBrands();

  return (
    <main className="min-h-screen bg-gray-950 flex flex-col items-center justify-center gap-8 p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-2">White-label Payment Platform</h1>
        <p className="text-gray-400">Select a brand to preview its dashboard</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl">
        {brands.map(({ config }) => (
          <Link
            key={config.id}
            href={`/${config.id}`}
            className="group rounded-2xl p-6 flex flex-col gap-3 transition-transform hover:scale-105"
            style={{ backgroundColor: config.theme.surfaceColor, color: config.theme.textColor }}
          >
            <div className="text-3xl">{config.theme.logoIcon}</div>
            <div>
              <p className="font-bold text-lg" style={{ color: config.theme.primaryColor }}>
                {config.name}
              </p>
              <p className="text-xs opacity-50 mt-0.5">
                Layout: {typeof config.layout === 'string' ? config.layout : 'custom'}
              </p>
            </div>
            <div className="flex gap-1.5 mt-1">
              {[config.theme.primaryColor, config.theme.accentColor, config.theme.secondaryColor].map((c) => (
                <span key={c} className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: c }} />
              ))}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
