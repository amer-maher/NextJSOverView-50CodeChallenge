import { Card, SectionTitle } from "@/components/ui";

export default async function DashboardPage() {
  const res = await fetch("http://localhost:3000/api/time", { cache: "no-store" }).catch(() => null);
  const time = res ? ((await res.json()) as { now: string }).now : "N/A";

  return (
    <div className="space-y-4">
      <SectionTitle title="Dashboard Overview" subtitle="Nested layout + server component." />
      <Card>
        <p className="text-sm text-[rgb(var(--muted))]">Server time (from /api/time): {time}</p>
      </Card>
    </div>
  );
}

