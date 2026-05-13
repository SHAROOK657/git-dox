"use client";

import Link from "next/link";
import { useDashboardTheme } from "@/src/UI/shared/theme-store";
import { appRoutes, dashboardNavigation } from "@/src/navigation/routes";
import { UserMenu } from "@/src/UI/shared/UserMenu";

type DashboardHeaderProps = {
  activeLabel: string;
};

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-slate-700 transition-colors dark:fill-slate-300" aria-hidden="true">
      <path d="M12 3a4 4 0 0 0-4 4v1.1c0 .78-.2 1.54-.59 2.22L6 13v1h12v-1l-1.41-2.68A4.98 4.98 0 0 1 16 8.1V7a4 4 0 0 0-4-4Zm0 18a3 3 0 0 0 2.82-2h-5.64A3 3 0 0 0 12 21Z" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-slate-700 transition-colors dark:fill-slate-300" aria-hidden="true">
      <path d="m19.14 12.94.86-1.49-.86-1.49-1.71-.28a5.95 5.95 0 0 0-.63-1.08l.57-1.63-1.41-1.41-1.63.57c-.34-.24-.7-.45-1.08-.63L13.06 3h-2.12l-.28 1.71c-.38.18-.74.39-1.08.63l-1.63-.57-1.41 1.41.57 1.63c-.24.34-.45.7-.63 1.08L4.86 9.96 4 11.45l.86 1.49 1.71.28c.18.38.39.74.63 1.08l-.57 1.63 1.41 1.41 1.63-.57c.34.24.7.45 1.08.63l.28 1.71h2.12l.28-1.71c.38-.18.74-.39 1.08-.63l1.63.57 1.41-1.41-.57-1.63c.24-.34.45-.7.63-1.08l1.71-.28ZM12 15.5A3.5 3.5 0 1 1 12 8.5a3.5 3.5 0 0 1 0 7Z" />
    </svg>
  );
}

function BugIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-orange-500 stroke-2" aria-hidden="true">
      <path d="m8 2 1.88 1.88" />
      <path d="M14.12 3.88 16 2" />
      <path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" />
      <path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6" />
      <path d="M12 20v-9" />
      <path d="M8 14H4" />
      <path d="M20 14h-4" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-orange-500 stroke-2" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-slate-600 stroke-2" aria-hidden="true">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

export function DashboardHeader({ activeLabel }: DashboardHeaderProps) {
  const isDarkMode = useDashboardTheme();

  function toggleTheme() {
    const nextDarkMode = !isDarkMode;
    document.documentElement.classList.toggle("dark", nextDarkMode);
    window.localStorage.setItem("dashboard-theme", nextDarkMode ? "dark" : "light");
    window.dispatchEvent(new CustomEvent("dashboard-theme-change", { detail: { isDarkMode: nextDarkMode } }));
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur transition-colors dark:border-[#262626] dark:bg-[#111111]/95">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-5 px-5 py-4 lg:px-8">
        <Link href="/" className="font-heading text-2xl font-semibold tracking-tight text-blue-700 transition-colors dark:text-orange-500">
          Roteen
        </Link>

        <nav className="hidden items-center gap-5 md:flex">
          {dashboardNavigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`border-b-2 pb-1 text-base transition ${
                item.label === activeLabel
                  ? "border-blue-600 font-semibold text-blue-700 dark:border-orange-500 dark:text-orange-500"
                  : "border-transparent text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Notifications"
            className="rounded-full p-1 transition hover:bg-slate-100 dark:hover:bg-[#222]"
          >
            <BellIcon />
          </button>
          <div className="group relative">
            <button
              type="button"
              aria-label="Settings"
              className="rounded-full p-1 transition hover:bg-slate-100 dark:hover:bg-[#222]"
            >
              <SettingsIcon />
            </button>
            <div className="invisible absolute right-0 top-full z-50 min-w-56 translate-y-2 rounded-md border border-slate-200 bg-white py-2 text-sm text-slate-700 opacity-0 shadow-lg transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 dark:border-[#333] dark:bg-[#1a1a1a] dark:text-slate-200">
              <Link
                href={appRoutes.bugReport}
                className="flex items-center justify-between gap-3 px-4 py-2 transition hover:bg-slate-50 hover:text-slate-950 dark:hover:bg-[#252525] dark:hover:text-white"
              >
                <span>Bug Report</span>
                <BugIcon />
              </Link>
              <button
              type="button"
              onClick={toggleTheme}
              className="flex w-full items-center justify-between gap-3 px-4 py-2 text-left transition hover:bg-slate-50 hover:text-slate-950 dark:hover:bg-[#252525] dark:hover:text-white"
            >
                <span suppressHydrationWarning>{isDarkMode ? "Light Theme" : "Dark Theme"}</span>
                {isDarkMode ? <SunIcon /> : <MoonIcon />}
              </button>
            </div>
          </div>
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
