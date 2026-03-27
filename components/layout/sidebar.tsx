'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { BarChart3, ClipboardList, Home, MapPinned, MessageSquareWarning, Shield } from 'lucide-react';

const items = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: BarChart3 },
  { href: '/admin/reports', label: 'Reports', icon: ClipboardList },
  { href: '/report', label: 'Report Fault', icon: MessageSquareWarning },
  { href: '/home', label: 'Home', icon: Home },
  { href: '/map', label: 'Live Map', icon: MapPinned },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden min-h-screen w-72 border-r border-slate-200 bg-white p-6 lg:block">
      <div className="mb-10 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
          <Shield className="h-6 w-6" />
        </div>
        <div>
          <div className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-600">CivicFix AI</div>
          <div className="text-xl font-bold text-slate-900">Municipal Intelligence</div>
        </div>
      </div>
      <nav className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className={clsx('flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium', pathname === item.href ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50')}>
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-8 rounded-2xl bg-slate-900 p-5 text-white">
        <p className="text-sm text-slate-300">Enterprise value</p>
        <p className="mt-2 text-lg font-semibold">Smarter routing, faster response, stronger accountability.</p>
      </div>
    </aside>
  );
}
