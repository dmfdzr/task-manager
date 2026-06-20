const statusClasses = {
  todo: "bg-primary-light text-primary-text",
  in_progress: "bg-info-light text-info",
  done: "bg-success-light text-success-text",
};

const priorityClasses = {
  high: "bg-danger-light text-danger-text",
  medium: "bg-warning-light text-warning-text",
  low: "bg-success-light text-success-text",
};

export default function Badge({ children, icon: Icon, tone = "neutral", type }) {
  const toneClass =
    type === "status"
      ? statusClasses[tone]
      : type === "priority"
        ? priorityClasses[tone]
        : "bg-slate-100 text-slate-700";

  return (
    <span className={`inline-flex min-h-7 items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${toneClass}`}>
      {Icon ? <Icon className="h-3.5 w-3.5" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
