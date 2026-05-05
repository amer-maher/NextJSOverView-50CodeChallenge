import Link from "next/link";
import { Badge, Card, SectionTitle } from "@/components/ui";
import { CHALLENGES } from "@/lib/challenges";
import { PROJECTS } from "@/lib/projects";

function levelLabel(level: "B" | "I" | "A") {
  if (level === "B") return { text: "Beginner", tone: "green" as const };
  if (level === "I") return { text: "Intermediate", tone: "amber" as const };
  return { text: "Advanced", tone: "blue" as const };
}

export default function HomePage() {
  const previewChallenges = CHALLENGES.slice(0, 6);
  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-3xl border bg-gradient-to-bl from-orange-500/10 via-transparent to-amber-500/10 p-8">
        <div className="max-w-2xl space-y-4">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            50 تحدّي Next.js + مشروعين نهائيين
          </h1>
          <p className="text-[rgb(var(--muted))]">
            صفحة عرض مرتبة للتحديات (B/I/A) مع صفحات تفاصيل، وبعدها عرض المشروعين: Mini LMS و eCommerce.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/challenges"
              className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700"
            >
              عرض التحديات
            </Link>
            <Link
              href="/projects"
              className="rounded-xl border bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
            >
              عرض المشروعين
            </Link>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <SectionTitle
          title="التحديات"
          subtitle="قائمة من 50 تحدّي مرتبة حسب المستوى. (B = مبتدئ، I = متوسط، A = متقدم)"
          actionHref="/challenges"
          actionLabel="كل التحديات"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {previewChallenges.map((c) => {
            const lvl = levelLabel(c.level);
            return (
              <Link key={c.id} href={`/challenges/${c.id}`} className="block">
                <Card className="h-full transition hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-[rgb(var(--muted))]">Challenge #{c.id}</p>
                      <p className="mt-1 font-medium">{c.title}</p>
                    </div>
                    <Badge tone={lvl.tone}>{lvl.text}</Badge>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <SectionTitle
          title="المشروعين النهائيين"
          subtitle="مشروعين واقعيين لتطبيق أغلب مفاهيم Next.js App Router."
          actionHref="/projects"
          actionLabel="كل التفاصيل"
        />
        <div className="grid gap-4 lg:grid-cols-2">
          {PROJECTS.map((p) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="block">
              <Card className="h-full transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-2">
                    <p className="text-lg font-semibold">{p.title}</p>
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
      </section>
    </div>
  );
}

