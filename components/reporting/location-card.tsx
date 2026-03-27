'use client';

import { MapPin } from 'lucide-react';

export function LocationCard({ latitude, longitude, label }: { latitude?: number; longitude?: number; label?: string }) {
  return (
    <div className="card">
      <div className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
        <MapPin className="h-4 w-4 text-blue-600" /> Live location
      </div>
      <p className="text-sm text-slate-600">{label || 'Waiting for location permission...'}</p>
      {latitude && longitude ? (
        <p className="mt-2 text-xs text-slate-500">Lat {latitude.toFixed(5)} · Lng {longitude.toFixed(5)}</p>
      ) : null}
    </div>
  );
}
