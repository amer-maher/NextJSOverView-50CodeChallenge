import Link from "next/link";
import { notFound } from "next/navigation";
import { Card } from "@/components/ui";
import { getChallenge } from "@/lib/challenges";
import { getDemoNode } from "@/challenges/serverRegistry";

export default function ChallengeDemoPage({ params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!Number.isFinite(id)) notFound();

  const challenge = getChallenge(id);
  if (!challenge) notFound();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm text-[rgb(var(--muted))]">Demo</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">
            Challenge #{id}: {challenge.title}
          </h1>
        </div>
        <div className="flex gap-2">
          <Link
            href={`/challenges/${id}`}
            className="rounded-xl border bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
          >
            تفاصيل التحدّي
          </Link>
          <Link
            href="/challenges"
            className="rounded-xl border bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
          >
            كل التحديات
          </Link>
        </div>
      </div>

      <Card className="p-6">
        {getDemoNode(id)}
      </Card>
    </div>
  );
}

