const toneClasses = {
  primary: "bg-primary-light text-primary-dark",
  success: "bg-success-light text-success-text",
  danger: "bg-danger-light text-danger-text",
  warning: "bg-warning-light text-warning-text",
};

export default function MetricCard({ icon: Icon, label, value, tone = "primary" }) {
  const iconClass = toneClasses[tone] ?? toneClasses.primary;
  return (
    <article className="rounded-xl border border-black/10 bg-white p-4 shadow-sm transition hover:shadow-soft">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-slate-600">{label}</p>
        <span className={`grid h-9 w-9 place-items-center rounded-lg ${iconClass}`}>
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-3 text-2xl font-medium text-slate-950">{value ?? 0}</p>
    </article>
  );
}
