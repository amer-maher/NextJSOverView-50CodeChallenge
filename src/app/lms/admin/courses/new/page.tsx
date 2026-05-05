import Link from "next/link";
import { Card, SectionTitle } from "@/components/ui";
import { adminCreateCourseAction } from "@/lib/lms/actions";

export const metadata = {
  title: "New Course - Mini LMS"
};

export default function NewCoursePage() {
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <SectionTitle title="New course" subtitle="Create a course" />
      <Card>
        <form action={adminCreateCourseAction} className="grid gap-3">
          <div>
            <label className="text-xs text-[rgb(var(--muted))]">Title</label>
            <input
              name="title"
              required
              className="mt-1 w-full rounded-xl border bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500/40"
            />
          </div>
          <div>
            <label className="text-xs text-[rgb(var(--muted))]">Description</label>
            <textarea
              name="description"
              required
              className="mt-1 min-h-24 w-full rounded-xl border bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500/40"
            />
          </div>
          <div>
            <label className="text-xs text-[rgb(var(--muted))]">Level</label>
            <select
              name="level"
              defaultValue="Beginner"
              className="mt-1 w-full rounded-xl border bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500/40"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            <button className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700">
              Create
            </button>
            <Link
              href="/lms/admin/courses"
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

