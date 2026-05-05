import Link from "next/link";
import { Badge, Card, SectionTitle } from "@/components/ui";
import { listCourses } from "@/lib/lms/store";

export const metadata = {
  title: "Mini LMS",
  description: "Landing page لمشروع Mini LMS"
};

export default async function LmsLandingPage() {
  const courses = await listCourses();
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-bl from-orange-500/10 via-transparent to-amber-500/10 p-8">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Mini LMS / Course Dashboard</h1>
        <p className="mt-3 text-[rgb(var(--muted))]">
          دخول، داشبورد، كورسات ودروس، تقدّم، كويز، وإدارة (Admin CRUD).
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/lms/courses" className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white">
            Browse Courses
          </Link>
          <Link
            href="/lms/dashboard"
            className="rounded-xl border bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
          >
            Dashboard
          </Link>
          <Badge>App Router</Badge>
          <Badge>TypeScript</Badge>
          <Badge>Tailwind</Badge>
          <Badge>Server Actions</Badge>
        </div>
      </section>

      <section className="space-y-4">
        <SectionTitle title="Courses" subtitle="ابدأ بكورس ثم افتح الدروس والكويز." />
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
      </section>
    </div>
  );
}

