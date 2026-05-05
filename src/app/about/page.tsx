import { Card, SectionTitle } from "@/components/ui";

export const metadata = {
  title: "About",
  description: "صفحة تعريف بسيطة للتحدّي #5."
};

export default function AboutPage() {
  return (
    <div className="space-y-4">
      <SectionTitle title="About" subtitle="صفحة بسيطة ضمن التحدّي #5." />
      <Card>
        <p className="text-sm text-[rgb(var(--muted))]">
          هذا مشروع تدريبي لعرض 50 تحدّي Next.js + مشروعين نهائيين.
        </p>
      </Card>
    </div>
  );
}

