import { Card, SectionTitle } from "@/components/ui";

export default function DashboardSettingsPage() {
  return (
    <div className="space-y-4">
      <SectionTitle title="Settings" subtitle="Nested route داخل dashboard." />
      <Card>
        <p className="text-sm text-[rgb(var(--muted))]">Settings page.</p>
      </Card>
    </div>
  );
}

