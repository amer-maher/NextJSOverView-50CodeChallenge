import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, Card, SectionTitle } from "@/components/ui";
import { getCourse } from "@/lib/lms/store";
import { getCompleted } from "@/lib/lms/session";

export async function generateMetadata({ params }: { params: { courseId: string } }) {
  const course = await getCourse(params.courseId);
  return {
    title: course ? `${course.title} - Mini LMS` : "Course - Mini LMS",
    description: course?.description ?? ""
  };
}

export default async function CoursePage({ params }: { params: { courseId: string } }) {
  const course = await getCourse(params.courseId);
  if (!course) notFound();

  const completed = getCompleted();
  const done = new Set(completed[course.id] ?? []);
  const progress = course.lessons.length ? Math.round((done.size / course.lessons.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">{course.title}</h1>
          <p className="text-sm text-[rgb(var(--muted))]">{course.description}</p>
          <div className="flex flex-wrap gap-2">
            <Badge>{course.level}</Badge>
            <Badge>{progress}%</Badge>
            <Link
              href={`/lms/courses/${course.id}/quiz`}
              className="rounded-xl border bg-white px-3 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
            >
              Quiz
            </Link>
          </div>
        </div>
        <Link
          href="/lms/courses"
          className="rounded-xl border bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
        >
          رجوع
        </Link>
      </div>

      <SectionTitle title="Lessons" subtitle="افتح الدرس وعلّمه مكتمل." />
      <div className="grid gap-3">
        {course.lessons.map((l) => {
          const isDone = done.has(l.id);
          return (
            <Link key={l.id} href={`/lms/courses/${course.id}/lessons/${l.id}`} className="block">
              <Card className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium">{l.title}</p>
                  <p className="mt-1 text-sm text-[rgb(var(--muted))]">{l.content}</p>
                </div>
                <span className={`text-xs ${isDone ? "text-emerald-600" : "text-[rgb(var(--muted))]"}`}>
                  {isDone ? "Completed" : "Not completed"}
                </span>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

