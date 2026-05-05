"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Card } from "@/components/ui";

export default function DashboardError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Card className="space-y-3">
      <p className="text-lg font-semibold">حصل خطأ داخل Dashboard</p>
      <p className="text-sm text-[rgb(var(--muted))]">{error.message}</p>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => reset()}
          className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700"
        >
          Retry
        </button>
        <Link
          href="/dashboard"
          className="rounded-xl border bg-white/40 px-4 py-2 text-sm font-medium hover:bg-white/60 dark:bg-slate-900/40 dark:hover:bg-slate-900/60"
        >
          رجوع
        </Link>
      </div>
    </Card>
  );
}

