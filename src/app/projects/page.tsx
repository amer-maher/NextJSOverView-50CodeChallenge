import Link from "next/link";
import { Badge, Card, SectionTitle } from "@/components/ui";
import { PROJECTS } from "@/lib/projects";

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <SectionTitle
        title="المشروعين النهائيين"
        subtitle="مشروعين واقعيين لتطبيق أغلب مفاهيم Next.js (Routing, Data, Actions, SEO, Caching...)."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {PROJECTS.map((p) => (
          <Link key={p.slug} href={`/projects/${p.slug}`} className="block">
            <Card className="h-full transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <h2 className="text-lg font-semibold">{p.title}</h2>
                  <p className="text-sm text-[rgb(var(--muted))]">{p.short}</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge>App Router</Badge>
                    <Badge>TypeScript</Badge>
                    <Badge>Tailwind</Badge>
                  </div>
                </div>
                <span className="text-sm text-[rgb(var(--muted))]">→</span>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

