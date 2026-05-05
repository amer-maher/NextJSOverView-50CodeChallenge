import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, SectionTitle } from "@/components/ui";
import { adminUpdateLessonAction } from "@/lib/lms/actions";
import { getCourse } from "@/lib/lms/store";

export const metadata = {
  title: "Edit Lesson - Mini LMS"
};

export default async function EditLessonPage({
  params
}: {
  params: { courseId: string; lessonId: string };
}) {
  const course = await getCourse(params.courseId);
  if (!course) notFound();
  const lesson = course.lessons.find((l) => l.id === params.lessonId);
  if (!lesson) notFound();

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <SectionTitle title="Edit lesson" subtitle={course.title} />
      <Card>
        <form action={adminUpdateLessonAction.bind(null, course.id, lesson.id)} className="grid gap-3">
          <div>
            <label className="text-xs text-[rgb(var(--muted))]">Title</label>
            <input
              name="title"
              required
              defaultValue={lesson.title}
              className="mt-1 w-full rounded-xl border bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500/40"
            />
          </div>
          <div>
            <label className="text-xs text-[rgb(var(--muted))]">Content</label>
            <textarea
              name="content"
              required
              defaultValue={lesson.content}
              className="mt-1 min-h-32 w-full rounded-xl border bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500/40"
            />
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            <button className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700">
              Save
            </button>
            <Link
              href={`/lms/admin/courses/${course.id}/edit`}
              className="rounded-xl border bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
            >
              Cancel
            </Link>
          </div>
        </form>
      </Card>
    </div>
  );
}

