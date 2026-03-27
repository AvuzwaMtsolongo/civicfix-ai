export default function MapPage() {
  return (
    <main className="min-h-screen bg-slate-50 p-10">
      <div className="card mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold">Live incident map</h1>
        <p className="mt-3 text-slate-600">Mapbox or Leaflet can be dropped in here next. The backend already stores lat/long per report and per incident.</p>
      </div>
    </main>
  );
}
