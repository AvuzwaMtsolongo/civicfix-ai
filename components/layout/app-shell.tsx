'use client';

import Link from 'next/link';
import { ReactNode, useMemo } from 'react';
import { usePathname } from 'next/navigation';
import { getSession } from '@/lib/auth';

type AppShellProps = {
  children: ReactNode;
};

type NavItem = {
  label: string;
  href: string;
};

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const session = useMemo(() => getSession(), []);
  const role =
    (session as any)?.user?.role ||
    (session as any)?.role ||
    'user';

  const navItems: NavItem[] =
    role === 'admin'
      ? [
          { label: 'Dashboard', href: '/dashboard' },
          { label: 'Reports', href: '/reports' },
        ]
      : [
          { label: 'Home', href: '/' },
          { label: 'Report Fault', href: '/report' },
          { label: 'My Reports', href: '/my-reports' },
        ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-[1440px]">
        <aside className="hidden w-72 shrink-0 border-r border-slate-200 bg-white lg:flex lg:flex-col">
          <div className="border-b border-slate-200 px-6 py-6">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-600">
              CivicFix AI
            </p>
            <h1 className="mt-2 text-xl font-black">Municipal Reporting</h1>
            <p className="mt-2 text-sm text-slate-500">
              {role === 'admin' ? 'Admin access' : 'Citizen access'}
            </p>
          </div>

          <nav className="flex-1 space-y-2 px-4 py-6">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-slate-200 px-4 py-4">
            <Link
              href="/"
              className="block rounded-2xl border border-slate-300 px-4 py-3 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Back to welcome
            </Link>
          </div>
        </aside>

        <div className="flex min-h-screen flex-1 flex-col">
          <header className="border-b border-slate-200 bg-white px-4 py-4 lg:hidden">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-600">
              CivicFix AI
            </p>
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition ${
                      active
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-slate-700 ring-1 ring-slate-200'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </header>

          <div className="flex-1">{children}</div>
        </div>
      </div>
    </div>
  );
}