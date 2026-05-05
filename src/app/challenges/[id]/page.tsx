import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, Card, SectionTitle } from "@/components/ui";
import { CHALLENGES, getChallenge, type ChallengeLevel } from "@/lib/challenges";

function label(level: ChallengeLevel) {
  if (level === "B") return { text: "Beginner", tone: "green" as const };
  if (level === "I") return { text: "Intermediate", tone: "amber" as const };
  return { text: "Advanced", tone: "blue" as const };
}

export function generateStaticParams() {
  return CHALLENGES.map((c) => ({ id: String(c.id) }));
}

export default function ChallengeDetailsPage({ params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!Number.isFinite(id)) notFound();

  const c = getChallenge(id);
  if (!c) notFound();

  const lvl = label(c.level);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm text-[rgb(var(--muted))]">Challenge #{c.id}</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">{c.title}</h1>
          <p className="mt-2 text-sm text-[rgb(var(--muted))]">{c.summary}</p>
        </div>
        <Badge tone={lvl.tone}>{lvl.text}</Badge>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="space-y-3 lg:col-span-2">
          <SectionTitle title="الهدف" />
          <p className="text-sm text-[rgb(var(--muted))]">{c.details.objective}</p>
        </Card>
        <Card className="space-y-3">
          <SectionTitle title="روابط" />
          <div className="flex flex-wrap gap-2">
            <Link
              href={`/challenges/${id}/demo`}
              className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700"
            >
              فتح Demo
            </Link>
            <Link
              href="/challenges"
              className="rounded-xl border bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
            >
              كل التحديات
            </Link>
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="space-y-3">
          <SectionTitle title="Acceptance Criteria" subtitle="متى نعتبر التحدّي مكتمل؟" />
          <ul className="list-disc pr-5 text-sm">
            {c.details.acceptance.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Card>
        <Card className="space-y-3">
          <SectionTitle title="Hints" subtitle="تلميحات تساعدك بدون ما تعطي الحل كامل." />
          <ul className="list-disc pr-5 text-sm">
            {c.details.hints.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="flex flex-wrap gap-2">
        <Link
          href="/challenges"
          className="rounded-xl border bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
        >
          رجوع للقائمة
        </Link>
        {id > 1 ? (
          <Link
            href={`/challenges/${id - 1}`}
            className="rounded-xl border bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
          >
            السابق
          </Link>
        ) : null}
        {id < 50 ? (
          <Link
            href={`/challenges/${id + 1}`}
            className="rounded-xl border bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
          >
            التالي
          </Link>
        ) : null}
      </div>
    </div>
  );
}

