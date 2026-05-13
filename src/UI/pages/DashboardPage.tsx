 "use client";

import { supabase } from "@/src/lib/supabase";
import { DashboardHeader } from "@/src/UI/layout/DashboardHeader";
import { ReactNode, useEffect, useRef, useState } from "react";

export type DashboardSubjectCard = {
  id: string;
  title: string;
  standard: string;
  chapters: string;
  chapterHighlight: string;
  progress: string;
  accent: string;
};

export type DashboardSubjectRecord = {
  id: string;
  standard: string | null;
  subject_name: string | null;
  chapters: { id: string; name: string | null }[] | null;
  questionCount?: number;
  quizCount?: number;
};

type RevealBlockProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
};

type ExploreSubjectCard = {
  id: string;
  badge: string;
  title: string;
  chapterCount: number;
  totalQuestions: number;
  totalQuizzes: number;
  progress: string;
  accent: string;
};

const accentPalette = ["#9d7cff", "#38bdf8", "#22c55e", "#f97316", "#14b8a6", "#fb7185"];

function toTitleCase(value: string) {
  return value
    .replace(/[_-]+/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

function mapSubjectToExploreCard(subject: DashboardSubjectRecord, index: number): ExploreSubjectCard {
  const title = toTitleCase(subject.subject_name?.trim() || "Untitled Subject");
  const chapters = subject.chapters ?? [];
  const chapterCount = chapters.length;
  const progressValue = chapterCount > 0 ? Math.min(100, Math.max(10, chapterCount * 25)) : 0;

  return {
    id: subject.id,
    badge: `Standard ${subject.standard ?? "N/A"}`,
    title,
    chapterCount,
    totalQuestions: subject.questionCount ?? 0,
    totalQuizzes: subject.quizCount ?? 0,
    progress: `${progressValue}%`,
    accent: accentPalette[index % accentPalette.length],
  };
}

async function countRowsForChapters(tableNames: string[], chapterIds: string[]) {
  if (chapterIds.length === 0) {
    return 0;
  }

  for (const tableName of tableNames) {
    const { count, error } = await supabase
      .from(tableName)
      .select("id", { count: "exact", head: true })
      .in("chapter_id", chapterIds);

    if (!error) {
      return count ?? 0;
    }
  }

  return 0;
}

async function withQuestionCounts(subjects: DashboardSubjectRecord[]) {
  return Promise.all(
    subjects.map(async (subject) => {
      const chapterIds = (subject.chapters ?? []).map((chapter) => chapter.id);

      return {
        ...subject,
        questionCount: await countRowsForChapters(["questions", "quiz_questions"], chapterIds),
        quizCount: await countRowsForChapters(["quizzes"], chapterIds),
      };
    }),
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 stroke-slate-500 dark:stroke-slate-400" fill="none" strokeWidth="2" aria-hidden="true">
      <circle cx="11" cy="11" r="6" />
      <path d="m20 20-4.2-4.2" />
    </svg>
  );
}

function ExploreCourseCard({
  card,
  animationDelayMs = 0,
}: {
  card: ExploreSubjectCard;
  animationDelayMs?: number;
}) {
  const stats = [
    { label: "Chapters", value: card.chapterCount },
    { label: "Questions", value: card.totalQuestions },
    { label: "Quizzes", value: card.totalQuizzes },
  ];

  return (
    <article
      className="relative aspect-square overflow-hidden rounded-[1.25rem] border border-slate-200 bg-white p-3 shadow-[0_12px_24px_rgba(15,23,42,0.12)] transition-colors dark:border-[#2f2f2f] dark:bg-[#161616] dark:shadow-none"
      style={{
        animation: `fadeLift 560ms cubic-bezier(0.16, 1, 0.3, 1) ${animationDelayMs}ms both`,
      }}
    >
      <div className="grid h-full grid-rows-[1fr_auto] gap-3">
        <div className="relative overflow-hidden rounded-[1rem] border border-white/15 bg-slate-950 p-4 text-white">
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(43,83,62,0.96) 0%, rgba(14,34,25,0.94) 46%, rgba(0,0,0,0.98) 100%)",
            }}
          />
          <div className="absolute -right-12 -top-16 h-36 w-36 rounded-full opacity-25 blur-2xl" style={{ background: card.accent }} />
          <div className="absolute inset-y-0 left-[58%] w-px rotate-12 bg-white/16" />
          <div className="relative">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-orange-400">{card.badge}</p>
              <h3 className="mt-2 line-clamp-2 font-heading text-2xl font-semibold leading-8">{card.title}</h3>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex aspect-square flex-col justify-between rounded-[0.85rem] border border-slate-200 bg-slate-50 p-3 dark:border-[#303030] dark:bg-[#202020]"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                {stat.label}
              </p>
              <p className="font-heading text-2xl font-semibold text-slate-950 dark:text-slate-100">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

function RevealBlock({ children, className = "", delayMs = 0 }: RevealBlockProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = containerRef.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -4% 0px",
      },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 1450ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform 1450ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </section>
  );
}

type DashboardPageProps = {
  ongoingCourses: DashboardSubjectCard[];
  initialExploreSubjects: DashboardSubjectRecord[];
};

export function DashboardPage({ initialExploreSubjects }: DashboardPageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [exploreSubjects, setExploreSubjects] = useState<DashboardSubjectRecord[]>(initialExploreSubjects);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    let isActive = true;
    const trimmedSearch = searchTerm.trim();

    const timer = window.setTimeout(async () => {
      if (!trimmedSearch) {
        if (isActive) {
          setExploreSubjects(initialExploreSubjects);
          setIsSearching(false);
        }
        return;
      }

      setIsSearching(true);

      const { data, error } = await supabase
        .from("subjects")
        .select("id, standard, subject_name, chapters(id, name)")
        .ilike("subject_name", `%${trimmedSearch}%`)
        .order("created_at", { ascending: true });

      if (!isActive) {
        return;
      }

      if (error) {
        console.error("Failed to search subjects:", error.message);
        setExploreSubjects([]);
        setIsSearching(false);
        return;
      }

      setExploreSubjects(await withQuestionCounts((data as DashboardSubjectRecord[]) ?? []));
      setIsSearching(false);
    }, 300);

    return () => {
      isActive = false;
      window.clearTimeout(timer);
    };
  }, [initialExploreSubjects, searchTerm]);

  return (
    <main className="bug-report-theme dark min-h-screen overflow-x-hidden !bg-[#0f0f0e] text-slate-950 transition-colors dark:bg-[#111111] dark:text-slate-100">
      <DashboardHeader activeLabel="Dashboard" />

      <div className="mx-auto max-w-[1560px] px-4 py-8 lg:px-6 lg:py-10">
        <RevealBlock>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-heading text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl dark:text-slate-100">
                Ongoing Courses
              </h1>
              <p className="mt-1.5 text-lg text-slate-600 md:text-xl dark:text-slate-400">Pick up where you left off</p>
            </div>
          </div>
        </RevealBlock>

        <RevealBlock
          className="mt-8 rounded-[1.5rem] border border-blue-100 bg-[#eaf2ff] px-5 py-5 shadow-[0_10px_24px_rgba(148,163,184,0.12)] transition-colors md:px-6 md:py-6 dark:border-[#333] dark:bg-[#1a1a1a] dark:shadow-none"
          delayMs={120}
        >
          <div className="grid gap-6 xl:grid-cols-[1.5fr_180px] xl:items-center">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-blue-700 dark:text-orange-500">
                <span className="text-lg">[]</span>
                <h2 className="font-heading text-2xl font-semibold md:text-3xl">Today&apos;s Learning Progress</h2>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <p className="text-lg font-semibold text-slate-700 md:text-xl dark:text-slate-300">Daily Goal Reached</p>
                <div className="flex items-center gap-4 text-sm font-semibold text-blue-700 md:text-base dark:text-orange-500">
                  <span>46min / 60min</span>
                  <a href="#" className="transition hover:text-blue-800">
                    View Activity &gt;
                  </a>
                </div>
              </div>

              <div className="mt-4 h-3 rounded-full bg-slate-200 dark:bg-[#333]">
                <div className="h-full w-[76%] rounded-full bg-blue-700 dark:bg-orange-500" />
              </div>
            </div>

            <div className="border-l border-blue-100 pl-6 text-center dark:border-[#333]">
              <p className="font-heading text-4xl font-semibold text-blue-700 md:text-5xl dark:text-orange-500">14</p>
              <p className="mt-1.5 text-xs uppercase tracking-[0.24em] text-slate-700 dark:text-slate-400">Mins to Goal</p>
            </div>
          </div>
        </RevealBlock>

        <RevealBlock className="mt-8" delayMs={180}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl dark:text-slate-100">
              Explore Courses
            </h2>

            <label className="flex w-full max-w-md items-center gap-3 rounded-[1rem] border border-slate-200 bg-white px-4 py-3 shadow-[0_8px_20px_rgba(148,163,184,0.1)] transition-colors dark:border-[#333] dark:bg-[#1a1a1a] dark:shadow-none">
              <SearchIcon />
              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by subject..."
                className="w-full border-0 bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 md:text-base dark:text-slate-200 dark:placeholder:text-slate-500"
              />
            </label>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {exploreSubjects.length > 0 ? (
              exploreSubjects.map((subject, index) => (
                  <ExploreCourseCard
                  key={`${subject.id}-${searchTerm || "all"}`}
                  card={mapSubjectToExploreCard(subject, index)}
                  animationDelayMs={index * 90}
                />
              ))
            ) : (
              <div className="md:col-span-2 rounded-[1.25rem] border border-dashed border-slate-300 bg-white px-6 py-10 text-center text-slate-500 dark:border-[#333] dark:bg-[#1a1a1a] dark:text-slate-400 xl:col-span-4">
                {isSearching ? "Searching subjects..." : "No matching subjects found in Supabase."}
              </div>
            )}
          </div>
        </RevealBlock>
      </div>
    </main>
  );
}
