import Link from "next/link";
import { Card, SectionTitle } from "@/components/ui";
import { listCourses } from "@/lib/lms/store";
import { adminDeleteCourseAction } from "@/lib/lms/actions";

export const metadata = {
  title: "Admin Courses - Mini LMS"
};

export default async function AdminCoursesPage() {
  const courses = await listCourses();
  return (
    <div className="space-y-4">
      <SectionTitle
        title="Courses"
        subtitle="Create / Edit / Delete"
        actionHref="/lms/admin/courses/new"
        actionLabel="New course"
      />

      <div className="grid gap-3">
        {courses.map((c) => (
          <Card key={c.id} className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold">{c.title}</p>
              <p className="mt-1 text-xs text-[rgb(var(--muted))]">{c.id}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href={`/lms/admin/courses/${c.id}/edit`}
                className="rounded-xl border bg-white px-3 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
              >
                Edit
              </Link>
              <form action={adminDeleteCourseAction.bind(null, c.id)}>
                <button className="rounded-xl bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700">
                  Delete
                </button>
              </form>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

