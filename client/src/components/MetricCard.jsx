export default function MetricCard({ icon: Icon, label, value }) {
  return (
    <article className="rounded-xl border border-black/10 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-slate-600">{label}</p>
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary-light text-primary-dark">
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-3 text-2xl font-medium text-slate-950">{value ?? 0}</p>
    </article>
  );
}
