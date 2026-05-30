import { notFound } from 'next/navigation';
import { getBrand } from '@/brands/registry';
import LayoutEngine from '@/layout-engine/LayoutEngine';

interface Props {
  params: Promise<{ brand: string }>;
}

export default async function BrandDashboard({ params }: Props) {
  const { brand } = await params;
  const entry = getBrand(brand);
  if (!entry) notFound();

  const { config, getData } = entry;
  return (
    <LayoutEngine
      layoutSpec={config.layout}
      theme={config.theme}
      data={getData()}
      brandId={config.id}
      page="dashboard"
    />
  );
}

export async function generateStaticParams() {
  const { getAllBrandIds } = await import('@/brands/registry');
  return getAllBrandIds().map((brand) => ({ brand }));
}
