import Link from "next/link";
import { Card, SectionTitle } from "@/components/ui";
import { listCourses } from "@/lib/lms/store";

export const metadata = {
  title: "Courses - Mini LMS"
};

export default async function CoursesPage() {
  const courses = await listCourses();
  return (
    <div className="space-y-4">
      <SectionTitle title="Courses" subtitle="قائمة الكورسات" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((c) => (
          <Link key={c.id} href={`/lms/courses/${c.id}`} className="block">
            <Card className="h-full transition hover:-translate-y-0.5 hover:shadow-md">
              <p className="text-xs text-[rgb(var(--muted))]">{c.level}</p>
              <p className="mt-1 font-semibold">{c.title}</p>
              <p className="mt-2 text-sm text-[rgb(var(--muted))]">{c.description}</p>
              <p className="mt-3 text-xs text-[rgb(var(--muted))]">{c.lessons.length} lessons</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

