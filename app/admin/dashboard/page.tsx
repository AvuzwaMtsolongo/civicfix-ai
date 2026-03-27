'use client';

import { useEffect, useState } from 'react';
import { Sidebar } from '@/components/layout/sidebar';
import { Topbar } from '@/components/layout/topbar';
import { apiFetch } from '@/lib/api';
import { getSession } from '@/lib/auth';

export default function DashboardPage() {
  const [summary, setSummary] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const session = getSession();
    if (!session) return;
    apiFetch('/api/v1/dashboard/summary', {}, session.access_token)
      .then(setSummary)
      .catch((err) => setError(err.message));
  }, []);

  return (
    <main className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1">
        <Topbar />
        <div className="p-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">Municipal dashboard</p>
              <h1 className="text-4xl font-black">Operational overview</h1>
            </div>
          </div>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[
              ['Total reports', summary?.total_reports],
              ['Active incidents', summary?.active_incidents],
              ['Resolved incidents', summary?.resolved_incidents],
              ['Critical / High', summary?.critical_or_high],
              ['Top issue type', summary?.top_issue_type],
              ['Top department', summary?.top_department],
            ].map(([label, value]) => (
              <div key={String(label)} className="card">
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-4 text-4xl font-black text-slate-900">{value ?? '—'}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="card">
              <h2 className="text-2xl font-bold">What decision-makers get</h2>
              <ul className="mt-4 space-y-3 text-slate-600">
                <li>Real-time visibility into open and solved incidents</li>
                <li>Issue type concentration and department load</li>
                <li>Better evidence for crew prioritization and resource allocation</li>
              </ul>
            </div>
            <div className="card">
              <h2 className="text-2xl font-bold">Metadata captured</h2>
              <ul className="mt-4 space-y-3 text-slate-600">
                <li>Fault type, department, priority, and report status</li>
                <li>Latitude, longitude, and location label</li>
                <li>Duplicate counts and latest report timing</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
