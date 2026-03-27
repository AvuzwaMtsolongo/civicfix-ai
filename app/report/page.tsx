'use client';

import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AppShell } from '@/components/layout/app-shell';
import { LocationCard } from '@/components/reporting/location-card';
import { apiFetch } from '@/lib/api';
import { getSession } from '@/lib/auth';

export default function ReportPage() {
  const session = useMemo(() => getSession(), []);
  const [description, setDescription] = useState('');
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [latitude, setLatitude] = useState<number>();
  const [longitude, setLongitude] = useState<number>();
  const [locationLabel, setLocationLabel] = useState('Capturing live location...');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatitude(pos.coords.latitude);
        setLongitude(pos.coords.longitude);
        setLocationLabel('Live location captured from device');
      },
      () => {
        setLocationLabel('Location blocked. Please enable GPS/location permissions to continue.');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, []);

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setImageDataUrl(result);
      setPreviewUrl(result);
    };
    reader.readAsDataURL(file);
  }

  async function submitReport(e: FormEvent) {
    e.preventDefault();
    setError('');
    setResult(null);

    try {
      if (!session) throw new Error('Please log in first.');
      if (latitude === undefined || longitude === undefined) {
        throw new Error('Live location is required for incident creation.');
      }

      setIsSubmitting(true);

      const response = await apiFetch(
        '/api/v1/reports',
        {
          method: 'POST',
          body: JSON.stringify({
            description,
            image_url: imageDataUrl,
            latitude,
            longitude,
            location_label: locationLabel,
          }),
        },
        (session as any).access_token
      );

      setResult(response);
      setDescription('');
      setImageDataUrl(null);
      setPreviewUrl(null);
    } catch (err: any) {
      setError(err.message || 'Failed to submit report');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AppShell>
      <main className="px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-blue-600">
              Fault Reporting
            </p>
            <h1 className="mt-3 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
              Report a municipal fault
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">
              Take a photo, allow live location, and submit the issue for municipal review.
              AI helps classify the fault and route it to the most relevant department.
            </p>
          </div>

          {!session ? (
            <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
              Please sign in before submitting a report.{' '}
              <Link href="/login" className="font-semibold underline">
                Go to login
              </Link>
            </div>
          ) : null}

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <form onSubmit={submitReport} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Fault picture
                </label>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center transition hover:bg-slate-100">
                  <span className="text-sm font-semibold text-slate-800">
                    Tap to upload or take a picture
                  </span>
                  <span className="mt-1 text-xs text-slate-500">
                    Works on mobile camera and gallery
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </label>

                {previewUrl ? (
                  <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
                    <img
                      src={previewUrl}
                      alt="Fault preview"
                      className="h-64 w-full object-cover"
                    />
                  </div>
                ) : (
                  <p className="mt-3 text-xs text-slate-500">
                    No image selected yet. You can still submit with a description, but photo upload improves AI classification.
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label className="mb-2 block text-sm font-semibold text-slate-800">
                  Optional description
                </label>
                <textarea
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none ring-0 placeholder:text-slate-400 focus:border-blue-500"
                  rows={6}
                  placeholder="Example: burst pipe flooding the road near the school gate"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="mt-5">
                <LocationCard latitude={latitude} longitude={longitude} label={locationLabel} />
              </div>

              {error ? (
                <p className="mt-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={!session || isSubmitting}
                className="mt-6 inline-flex items-center justify-center rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                {isSubmitting ? 'Submitting...' : 'Submit report'}
              </button>
            </form>

            <div className="space-y-6">
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <h2 className="text-2xl font-bold">How AI helps</h2>
                <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600 sm:text-base">
                  <li>• Detects likely fault type from image and text</li>
                  <li>• Falls back to keyword rules when no image is provided</li>
                  <li>• Suggests department routing from detected metadata</li>
                  <li>• Links repeated reports by type, time, and location radius</li>
                </ul>
              </div>

              {result ? (
                <div className="rounded-3xl border border-blue-200 bg-blue-50 p-5 shadow-sm sm:p-6">
                  <h3 className="text-2xl font-bold text-slate-900">Submission result</h3>
                  <div className="mt-4 space-y-2 text-sm text-slate-700">
                    <p><strong>Issue type:</strong> {result.issue_type}</p>
                    <p><strong>Department:</strong> {result.department_name}</p>
                    <p><strong>Priority:</strong> {result.priority}</p>
                    <p><strong>Incident ID:</strong> #{result.incident_id}</p>
                    <p><strong>Duplicate linked:</strong> {result.duplicate_linked ? 'Yes' : 'No'}</p>
                    <p><strong>Status:</strong> {result.status}</p>
                    <p><strong>Message:</strong> {result.message}</p>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </main>
    </AppShell>
  );
}