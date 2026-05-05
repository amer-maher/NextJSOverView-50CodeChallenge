import Link from "next/link";
import { Card } from "@/components/ui";

export default function NotFound() {
  return (
    <Card className="mx-auto max-w-xl">
      <h1 className="text-xl font-semibold">الصفحة غير موجودة</h1>
      <p className="mt-2 text-sm text-[rgb(var(--muted))]">
        الرابط الذي فتحته غير صحيح أو تم نقل الصفحة.
      </p>
      <div className="mt-4 flex gap-2">
        <Link
          href="/"
          className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700"
        >
          الصفحة الرئيسية
        </Link>
        <Link
          href="/challenges"
          className="rounded-xl border bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
        >
          التحديات
        </Link>
      </div>
    </Card>
  );
}

