import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CivicFix AI',
  description: 'Municipal fault reporting for citizens and local government teams.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">{children}</body>
    </html>
  );
}