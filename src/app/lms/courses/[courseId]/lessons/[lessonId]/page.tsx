import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, SectionTitle } from "@/components/ui";
import { getCourse } from "@/lib/lms/store";
import { getCompleted } from "@/lib/lms/session";
import { toggleLessonCompleteAction } from "@/lib/lms/actions";

export async function generateMetadata({ params }: { params: { courseId: string; lessonId: string } }) {
  const course = await getCourse(params.courseId);
  const lesson = course?.lessons.find((l) => l.id === params.lessonId);
  return {
    title: lesson ? `${lesson.title} - ${course?.title ?? ""}` : "Lesson - Mini LMS"
  };
}

export default async function LessonPage({ params }: { params: { courseId: string; lessonId: string } }) {
  const course = await getCourse(params.courseId);
  if (!course) notFound();
  const lesson = course.lessons.find((l) => l.id === params.lessonId);
  if (!lesson) notFound();

  const completed = getCompleted();
  const done = new Set(completed[course.id] ?? []);
  const isDone = done.has(lesson.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-sm text-[rgb(var(--muted))]">{course.title}</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">{lesson.title}</h1>
        </div>
        <Link
          href={`/lms/courses/${course.id}`}
          className="rounded-xl border bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
        >
          رجوع
        </Link>
      </div>

      <Card className="space-y-3">
        <SectionTitle title="Content" />
        <p className="text-sm text-[rgb(var(--muted))]">{lesson.content}</p>
      </Card>

      <form action={toggleLessonCompleteAction.bind(null, course.id, lesson.id)}>
        <button
          className={`rounded-xl px-4 py-2 text-sm font-medium text-white ${
            isDone ? "bg-emerald-600 hover:bg-emerald-700" : "bg-orange-600 hover:bg-orange-700"
          }`}
        >
          {isDone ? "Mark as not completed" : "Mark as completed"}
        </button>
      </form>
    </div>
  );
}

