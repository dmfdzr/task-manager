export default function TaskSkeleton() {
  return (
    <div className="rounded-xl border border-black/10 bg-white p-4 shadow-sm">
      <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200" />
      <div className="mt-3 h-3 w-full animate-pulse rounded bg-slate-100" />
      <div className="mt-2 h-3 w-4/5 animate-pulse rounded bg-slate-100" />
      <div className="mt-4 flex gap-2">
        <div className="h-7 w-20 animate-pulse rounded-md bg-slate-100" />
        <div className="h-7 w-20 animate-pulse rounded-md bg-slate-100" />
        <div className="h-7 w-24 animate-pulse rounded-md bg-slate-100" />
      </div>
    </div>
  );
}
