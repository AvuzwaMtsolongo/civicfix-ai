'use client';

import { useEffect, useMemo, useState } from 'react';
import { Sidebar } from '@/components/layout/sidebar';
import { Topbar } from '@/components/layout/topbar';
import { apiFetch } from '@/lib/api';
import { getSession } from '@/lib/auth';

export default function ReportsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [error, setError] = useState('');

  useEffect(() => {
    const session = getSession();
    if (!session) return;
    apiFetch<any[]>('/api/v1/incidents', {}, session.access_token)
      .then(setItems)
      .catch((err) => setError(err.message));
  }, []);

  const filtered = useMemo(
    () => items.filter((item) => statusFilter === 'All' ? true : item.status === statusFilter),
    [items, statusFilter]
  );

  return (
    <main className="flex min-h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1">
        <Topbar />
        <div className="p-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">Incident management</p>
              <h1 className="text-4xl font-black">Reported faults</h1>
            </div>
            <select className="input max-w-56" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option>All</option>
              <option>Active</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>
          </div>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <div className="card overflow-hidden p-0">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-100 text-slate-600">
                <tr>
                  <th className="px-5 py-4">Title</th>
                  <th className="px-5 py-4">Type</th>
                  <th className="px-5 py-4">Department</th>
                  <th className="px-5 py-4">Priority</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Duplicates</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.id} className="border-t border-slate-100">
                    <td className="px-5 py-4 font-medium text-slate-900">{item.title}</td>
                    <td className="px-5 py-4">{item.issue_type}</td>
                    <td className="px-5 py-4">{item.department_name}</td>
                    <td className="px-5 py-4">{item.priority}</td>
                    <td className="px-5 py-4">{item.status}</td>
                    <td className="px-5 py-4">{item.duplicate_count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
