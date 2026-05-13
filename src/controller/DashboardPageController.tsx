import { createServerSupabaseClient } from "@/src/lib/supabase-server";
import {
  DashboardPage,
  type DashboardSubjectCard,
  type DashboardSubjectRecord,
} from "@/src/UI/pages/DashboardPage";

const accentPalette = ["#9d7cff", "#c59d18", "#38bdf8", "#22c55e", "#fb7185", "#f97316", "#14b8a6"];

function toTitleCase(value: string) {
  return value
    .replace(/[_-]+/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

function mapSubjectsToCards(subjects: DashboardSubjectRecord[]): DashboardSubjectCard[] {
  const maxChapterCount = Math.max(1, ...subjects.map((subject) => subject.chapters?.length ?? 0));

  return subjects.map((subject, index) => {
    const chapterCount = subject.chapters?.length ?? 0;
    const progressValue = Math.max(8, Math.round((chapterCount / maxChapterCount) * 100));
    const latestChapter = subject.chapters?.[chapterCount - 1]?.name?.trim();

    return {
      id: subject.id,
      title: toTitleCase(subject.subject_name?.trim() || "Untitled Subject"),
      standard: `Standard ${subject.standard ?? "N/A"}`,
      chapters: `${chapterCount} ${chapterCount === 1 ? "Chapter" : "Chapters"}`,
      chapterHighlight: latestChapter || "No chapters yet",
      progress: `${progressValue}%`,
      accent: accentPalette[index % accentPalette.length],
    };
  });
}

async function countRowsForChapters(
  supabase: Awaited<ReturnType<typeof createServerSupabaseClient>>,
  tableNames: string[],
  chapterIds: string[],
) {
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

async function withQuestionCounts(
  supabase: Awaited<ReturnType<typeof createServerSupabaseClient>>,
  subjects: DashboardSubjectRecord[],
) {
  return Promise.all(
    subjects.map(async (subject) => {
      const chapterIds = (subject.chapters ?? []).map((chapter) => chapter.id);

      return {
        ...subject,
        questionCount: await countRowsForChapters(supabase, ["questions", "quiz_questions"], chapterIds),
        quizCount: await countRowsForChapters(supabase, ["quizzes"], chapterIds),
      };
    }),
  );
}

export async function DashboardPageController() {
  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase
    .from("subjects")
    .select("id, standard, subject_name, chapters(id, name)")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Failed to fetch dashboard subjects:", error.message);
    return <DashboardPage ongoingCourses={[]} initialExploreSubjects={[]} />;
  }

  const subjects = await withQuestionCounts(supabase, (data as DashboardSubjectRecord[]) ?? []);

  return (
    <DashboardPage
      ongoingCourses={mapSubjectsToCards(subjects)}
      initialExploreSubjects={subjects}
    />
  );
}
