import { Card, SectionTitle } from "@/components/ui";

export const metadata = {
  title: "Contact",
  description: "صفحة تواصل بسيطة ضمن التحدّي #5."
};

export default function ContactPage() {
  return (
    <div className="space-y-4">
      <SectionTitle title="Contact" subtitle="صفحة بسيطة ضمن التحدّي #5." />
      <Card className="space-y-2">
        <p className="text-sm text-[rgb(var(--muted))]">Email: example@example.com</p>
        <p className="text-sm text-[rgb(var(--muted))]">Phone: +000 000 000</p>
      </Card>
    </div>
  );
}

