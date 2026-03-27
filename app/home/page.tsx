import Link from 'next/link';
import { Topbar } from '@/components/layout/topbar';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Topbar />
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="card">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">Citizen portal</p>
            <h1 className="mt-4 text-5xl font-black leading-tight">See a fault? Report it fast and let the city act on it.</h1>
            <p className="mt-4 max-w-3xl text-lg text-slate-600">Take a picture, allow live location, add an optional description, and submit. AI helps identify the issue and routes it to the right department.</p>
            <div className="mt-8 flex gap-4">
              <Link href="/report" className="btn-primary">Report a fault</Link>
            </div>
          </section>
          <section className="card">
            <h2 className="text-2xl font-bold">What happens next</h2>
            <ul className="mt-6 space-y-4 text-slate-600">
              <li>1. Live location captured or manual pin selected</li>
              <li>2. AI or rules detect the issue type</li>
              <li>3. Department and priority are assigned</li>
              <li>4. Duplicates in the same area are linked automatically</li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
