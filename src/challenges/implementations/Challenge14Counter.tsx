"use client";

import { useMemo, useState } from "react";

export default function Challenge14Counter() {
  const [count, setCount] = useState(0);
  const parity = useMemo(() => (count % 2 === 0 ? "زوجي" : "فردي"), [count]);

  return (
    <div className="space-y-4">
      <p className="text-sm text-[rgb(var(--muted))]">
        Counter بسيط (Client Component) مع حالة وتحديث فوري.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <button
          className="rounded-xl border bg-white/40 px-4 py-2 text-sm font-medium hover:bg-white/60 dark:bg-slate-900/40 dark:hover:bg-slate-900/60"
          onClick={() => setCount((c) => c - 1)}
        >
          -1
        </button>
        <div className="min-w-32 rounded-2xl border bg-[rgb(var(--card))] px-4 py-3 text-center">
          <p className="text-xs text-[rgb(var(--muted))]">القيمة</p>
          <p className="text-2xl font-semibold tabular-nums">{count}</p>
          <p className="mt-1 text-xs text-[rgb(var(--muted))]">{parity}</p>
        </div>
        <button
          className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700"
          onClick={() => setCount((c) => c + 1)}
        >
          +1
        </button>
        <button
          className="rounded-xl border bg-white/40 px-4 py-2 text-sm font-medium hover:bg-white/60 dark:bg-slate-900/40 dark:hover:bg-slate-900/60"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

