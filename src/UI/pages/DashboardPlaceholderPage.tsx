import { DashboardHeader } from "@/src/UI/layout/DashboardHeader";

type DashboardPlaceholderPageProps = {
  activeLabel: string;
  title: string;
  description: string;
};

export function DashboardPlaceholderPage({
  activeLabel,
  title,
  description,
}: DashboardPlaceholderPageProps) {
  return (
    <main className="bug-report-theme dark min-h-screen !bg-[#0f0f0e] text-slate-950 transition-colors dark:bg-[#111111] dark:text-slate-100">
      <DashboardHeader activeLabel={activeLabel} />

      <section className="mx-auto max-w-[1600px] px-6 py-16 lg:px-10">
        <div className="rounded-[2.2rem] border border-slate-200 bg-white p-10 shadow-[0_18px_40px_rgba(148,163,184,0.12)] transition-colors dark:border-[#262626] dark:bg-[#1a1a1a] dark:shadow-none">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-blue-700 dark:text-orange-500">
            {activeLabel}
          </p>
          <h1 className="mt-4 font-heading text-5xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-5 max-w-3xl text-xl leading-9 text-slate-600 dark:text-slate-400">{description}</p>
        </div>
      </section>
    </main>
  );
}
