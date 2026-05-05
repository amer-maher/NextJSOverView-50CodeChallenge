import Link from "next/link";
import { Badge, Card, SectionTitle } from "@/components/ui";
import { listCourses } from "@/lib/lms/store";
import { getCompleted, getQuizResults, getRole } from "@/lib/lms/session";

export const metadata = {
  title: "Dashboard - Mini LMS"
};

export default async function LmsDashboardPage() {
  const courses = await listCourses();
  const completed = getCompleted();
  const quiz = getQuizResults();
  const role = getRole();

  return (
    <div className="space-y-6">
      <SectionTitle title="Dashboard" subtitle="Progress + Quiz results" />

      <div className="flex flex-wrap gap-2">
        <Badge>{role}</Badge>
        <Link
          href="/lms/courses"
          className="rounded-xl border bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
        >
          Browse courses
        </Link>
        {role === "admin" ? (
          <Link
            href="/lms/admin/courses"
            className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700"
          >
            Admin
          </Link>
        ) : null}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {courses.map((c) => {
          const done = new Set(completed[c.id] ?? []);
          const progress = c.lessons.length ? Math.round((done.size / c.lessons.length) * 100) : 0;
          const q = quiz[c.id];
          return (
            <Card key={c.id} className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs text-[rgb(var(--muted))]">{c.level}</p>
                  <p className="mt-1 font-semibold">{c.title}</p>
                </div>
                <Badge>{progress}%</Badge>
              </div>
              <div className="h-2 overflow-hidden rounded-full border bg-white/30 dark:bg-slate-900/30">
                <div className="h-full bg-emerald-500" style={{ width: `${progress}%` }} />
              </div>
              <p className="text-sm text-[rgb(var(--muted))]">
                Lessons: {done.size}/{c.lessons.length}
              </p>
              <p className="text-sm text-[rgb(var(--muted))]">
                Quiz: {q ? `${q.score}/${q.total}` : "—"}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Link className="rounded-xl bg-orange-600 px-3 py-2 text-sm font-medium text-white" href={`/lms/courses/${c.id}`}>
                  Open
                </Link>
                <Link
                  className="rounded-xl border bg-white px-3 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
                  href={`/lms/courses/${c.id}/quiz`}
                >
                  Quiz
                </Link>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

