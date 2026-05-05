import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, SectionTitle } from "@/components/ui";
import { adminUpdateCourseAction, adminDeleteLessonAction } from "@/lib/lms/actions";
import { getCourse } from "@/lib/lms/store";

export const metadata = {
  title: "Edit Course - Mini LMS"
};

export default async function EditCoursePage({ params }: { params: { courseId: string } }) {
  const course = await getCourse(params.courseId);
  if (!course) notFound();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SectionTitle title="Edit course" subtitle={course.id} />
        <Link
          href="/lms/admin/courses"
          className="rounded-xl border bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
        >
          رجوع
        </Link>
      </div>

      <Card>
        <form action={adminUpdateCourseAction.bind(null, course.id)} className="grid gap-3">
          <div>
            <label className="text-xs text-[rgb(var(--muted))]">Title</label>
            <input
              name="title"
              required
              defaultValue={course.title}
              className="mt-1 w-full rounded-xl border bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500/40"
            />
          </div>
          <div>
            <label className="text-xs text-[rgb(var(--muted))]">Description</label>
            <textarea
              name="description"
              required
              defaultValue={course.description}
              className="mt-1 min-h-24 w-full rounded-xl border bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500/40"
            />
          </div>
          <div>
            <label className="text-xs text-[rgb(var(--muted))]">Level</label>
            <select
              name="level"
              defaultValue={course.level}
              className="mt-1 w-full rounded-xl border bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500/40"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
          <button className="w-fit rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700">
            Save
          </button>
        </form>
      </Card>

      <div className="space-y-3">
        <SectionTitle
          title="Lessons"
          subtitle={`${course.lessons.length} lessons`}
          actionHref={`/lms/admin/courses/${course.id}/lessons/new`}
          actionLabel="New lesson"
        />
        <div className="grid gap-2">
          {course.lessons.map((l) => (
            <Card key={l.id} className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold">{l.title}</p>
                <p className="mt-1 text-xs text-[rgb(var(--muted))]">{l.id}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/lms/admin/courses/${course.id}/lessons/${l.id}/edit`}
                  className="rounded-xl border bg-white px-3 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
                >
                  Edit
                </Link>
                <form action={adminDeleteLessonAction.bind(null, course.id, l.id)}>
                  <button className="rounded-xl bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700">
                    Delete
                  </button>
                </form>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

