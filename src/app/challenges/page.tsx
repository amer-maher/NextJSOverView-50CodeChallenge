import Link from "next/link";
import { Badge, Card, SectionTitle } from "@/components/ui";
import { CHALLENGES, type ChallengeLevel } from "@/lib/challenges";

function toneForLevel(level: ChallengeLevel) {
  if (level === "B") return { text: "Beginner", tone: "green" as const };
  if (level === "I") return { text: "Intermediate", tone: "amber" as const };
  return { text: "Advanced", tone: "blue" as const };
}

export default function ChallengesPage({
  searchParams
}: {
  searchParams?: { q?: string; level?: string };
}) {
  const q = (searchParams?.q ?? "").trim();
  const level = (searchParams?.level ?? "").trim().toUpperCase();

  const filtered = CHALLENGES.filter((c) => {
    const matchesQuery = q ? c.title.toLowerCase().includes(q.toLowerCase()) : true;
    const matchesLevel = level ? c.level === level : true;
    return matchesQuery && matchesLevel;
  });

  return (
    <div className="space-y-6">
      <SectionTitle
        title="كل التحديات (50)"
        subtitle="ابحث بالعنوان أو فلتر بالمستوى. (B/I/A)"
      />

      <Card>
        <form className="grid gap-3 sm:grid-cols-3" action="/challenges" method="get">
          <div className="sm:col-span-2">
            <label className="text-xs text-[rgb(var(--muted))]">بحث</label>
            <input
              name="q"
              defaultValue={q}
              placeholder="مثال: metadata, loading, auth..."
              className="mt-1 w-full rounded-xl border bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500/40"
            />
          </div>
          <div>
            <label className="text-xs text-[rgb(var(--muted))]">المستوى</label>
            <select
              name="level"
              defaultValue={level}
              className="mt-1 w-full rounded-xl border bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500/40"
            >
              <option value="">الكل</option>
              <option value="B">Beginner (B)</option>
              <option value="I">Intermediate (I)</option>
              <option value="A">Advanced (A)</option>
            </select>
          </div>
          <div className="sm:col-span-3 flex flex-wrap items-center gap-2">
            <button
              type="submit"
              className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700"
            >
              تطبيق
            </button>
            <Link
              href="/challenges"
              className="rounded-xl border bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
            >
              إعادة ضبط
            </Link>
            <span className="text-xs text-[rgb(var(--muted))]">
              النتائج: {filtered.length}
            </span>
          </div>
        </form>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((c) => {
          const lvl = toneForLevel(c.level);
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
    </div>
  );
}

