import { Badge, Card } from "@/components/ui";

function DemoButton({
  children,
  variant = "primary"
}: {
  children: React.ReactNode;
  variant?: "primary" | "ghost";
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-orange-500/40";
  const styles =
    variant === "primary"
      ? "bg-orange-600 text-white hover:bg-orange-700"
      : "border bg-white/40 hover:bg-white/60 dark:bg-slate-900/40 dark:hover:bg-slate-900/60";
  return <button className={`${base} ${styles}`}>{children}</button>;
}

export default function Challenge03ReusableUi() {
  return (
    <div className="space-y-4">
      <p className="text-sm text-[rgb(var(--muted))]">
        مثال سريع على Components قابلة لإعادة الاستخدام: Button + Card + Badge.
      </p>

      <div className="flex flex-wrap gap-2">
        <DemoButton>Primary</DemoButton>
        <DemoButton variant="ghost">Ghost</DemoButton>
      </div>

      <div className="flex flex-wrap gap-2">
        <Badge tone="green">Success</Badge>
        <Badge tone="amber">Warning</Badge>
        <Badge tone="blue">Info</Badge>
        <Badge>Neutral</Badge>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Card>
          <p className="font-medium">Card A</p>
          <p className="mt-1 text-sm text-[rgb(var(--muted))]">محتوى داخل Card.</p>
        </Card>
        <Card>
          <p className="font-medium">Card B</p>
          <p className="mt-1 text-sm text-[rgb(var(--muted))]">محتوى ثاني.</p>
        </Card>
      </div>
    </div>
  );
}

