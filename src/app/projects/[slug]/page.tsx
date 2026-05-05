import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, Card, SectionTitle } from "@/components/ui";
import { PROJECTS, getProject } from "@/lib/projects";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default function ProjectDetailsPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">{project.title}</h1>
          <p className="text-sm text-[rgb(var(--muted))]">{project.short}</p>
          <div className="flex flex-wrap gap-2">
            <Badge>App Router</Badge>
            <Badge>TypeScript</Badge>
            <Badge>Tailwind</Badge>
          </div>
        </div>
        <Link
          href="/projects"
          className="rounded-xl border bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
        >
          رجوع
        </Link>
      </div>

      {project.slug === "mini-lms" ? (
        <Card className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-sm font-semibold">فتح المشروع</p>
            <p className="mt-1 text-xs text-[rgb(var(--muted))]">Mini LMS جاهز على /lms</p>
          </div>
          <Link
            href="/lms"
            className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700"
          >
            Open Mini LMS
          </Link>
        </Card>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2 space-y-3">
          <SectionTitle title="النطاق (Scope)" />
          <ul className="list-disc pr-5 text-sm">
            {project.scope.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </Card>

        <div className="space-y-4">
          <Card className="space-y-3">
            <SectionTitle title="التقنيات" />
            <ul className="list-disc pr-5 text-sm">
              {project.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </Card>
          <Card className="space-y-3">
            <SectionTitle title="المخرجات (Deliverables)" />
            <ul className="list-disc pr-5 text-sm">
              {project.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}

