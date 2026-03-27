'use client';

import Link from 'next/link';
import { clearSession, getSession } from '@/lib/auth';
import { useRouter } from 'next/navigation';

export function Topbar() {
  const router = useRouter();
  const session = typeof window !== 'undefined' ? getSession() : null;

  return (
    <div className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
      <div>
        <h1 className="text-xl font-bold text-slate-900">CivicFix Enterprise</h1>
        <p className="text-sm text-slate-500">Geolocated fault reporting with AI-assisted routing</p>
      </div>
      <div className="flex items-center gap-4 text-sm">
        <Link href="/home" className="text-slate-600 hover:text-slate-900">Home</Link>
        <Link href="/report" className="text-slate-600 hover:text-slate-900">Report</Link>
        {session?.role === 'admin' && <Link href="/admin/dashboard" className="text-slate-600 hover:text-slate-900">Admin</Link>}
        {session ? (
          <button className="btn-secondary" onClick={() => { clearSession(); router.push('/auth/login'); }}>Logout</button>
        ) : (
          <Link href="/auth/login" className="btn-primary">Login</Link>
        )}
      </div>
    </div>
  );
}
