import { LayoutPanelLeft } from "lucide-react";

export default function AuthShell({ children, title, subtitle }) {
  return (
    <main className="grid min-h-dvh bg-[#f8f7fb] px-4 py-8 lg:grid-cols-[1fr_480px] lg:p-0">
      <section className="hidden min-h-dvh flex-col justify-between bg-primary p-10 text-white lg:flex">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15">
            <LayoutPanelLeft className="h-6 w-6" />
          </span>
          <div>
            <p className="text-xl font-semibold">Plannr</p>
            <p className="text-sm text-white/75">Plan better. Do more.</p>
          </div>
        </div>
        <div className="max-w-xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-white/65">Task Manager</p>
          <h1 className="text-5xl font-medium leading-tight">Kelola task, prioritas, dan deadline dalam satu dashboard.</h1>
        </div>
        <p className="text-sm text-white/70">Built for students, freelancers, and professionals.</p>
      </section>
      <section className="mx-auto flex w-full max-w-md items-center lg:mx-0 lg:max-w-none lg:bg-white lg:px-12">
        <div className="w-full rounded-xl border border-black/10 bg-white p-6 shadow-soft lg:border-0 lg:p-0 lg:shadow-none">
          <div className="mb-7">
            <div className="mb-4 flex items-center gap-2 lg:hidden">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-white">
                <LayoutPanelLeft className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold">Plannr</p>
                <p className="text-xs text-neutral">Plan better. Do more.</p>
              </div>
            </div>
            <h1 className="text-2xl font-medium text-slate-950">{title}</h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">{subtitle}</p>
          </div>
          {children}
        </div>
      </section>
    </main>
  );
}
