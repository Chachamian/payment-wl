// Thin layout — just passes through. LayoutEngine is rendered per-page.
export default function BrandLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
