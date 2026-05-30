import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'White-label Payment Platform',
  description: 'Multi-brand payment dashboard MVP',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
