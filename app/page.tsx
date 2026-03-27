import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid w-full gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-600">
              Municipal Fault Reporting
            </p>

            <h1 className="mt-4 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
              Welcome to Municipal Reporting
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Sign in to report and track service issues in your area. Citizens can
              submit faults using live location and a photo, while municipal teams
              manage incoming reports through a focused operations dashboard.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/login"
                className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Sign in as User
              </Link>

              <Link
                href="/login?mode=admin"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
              >
                Sign in as Admin
              </Link>

              <Link
                href="/register"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
              >
                Register
              </Link>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-bold">How it works</h2>

            <div className="mt-6 space-y-4 text-sm leading-6 text-slate-600 sm:text-base">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">1. Capture and submit</p>
                <p className="mt-1">
                  Take a photo, allow live location, add an optional description,
                  and submit the fault.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">2. AI first triage</p>
                <p className="mt-1">
                  The system classifies the likely fault type, maps it to a department,
                  and applies metadata for reporting.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">3. Municipal action</p>
                <p className="mt-1">
                  Admins review active and resolved reports, monitor backlog, and act
                  faster with cleaner fault data.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}