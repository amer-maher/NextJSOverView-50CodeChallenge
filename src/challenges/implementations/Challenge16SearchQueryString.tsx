"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Badge } from "@/components/ui";

const ITEMS = [
  "next/link",
  "next/image",
  "App Router",
  "Server Components",
  "Server Actions",
  "Route Handlers",
  "Metadata API",
  "Caching",
  "ISR",
  "Middleware"
];

export default function Challenge16SearchQueryString() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const initial = sp.get("q") ?? "";
  const [q, setQ] = useState(initial);

  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase();
    return qq ? ITEMS.filter((x) => x.toLowerCase().includes(qq)) : ITEMS;
  }, [q]);

  const apply = () => {
    const params = new URLSearchParams(sp.toString());
    if (q.trim()) params.set("q", q.trim());
    else params.delete("q");
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-[rgb(var(--muted))]">
        البحث هنا يكتب/يقرأ من Query String (مثل: <Badge> ?q=app </Badge>).
      </p>

      <div className="flex flex-wrap items-center gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="w-full max-w-md rounded-xl border bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500/40"
          placeholder="اكتب كلمة..."
        />
        <button
          onClick={apply}
          className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700"
        >
          بحث
        </button>
        <button
          onClick={() => {
            setQ("");
            router.push(pathname);
          }}
          className="rounded-xl border bg-white/40 px-4 py-2 text-sm font-medium hover:bg-white/60 dark:bg-slate-900/40 dark:hover:bg-slate-900/60"
        >
          مسح
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {filtered.map((x) => (
          <span key={x} className="rounded-full border bg-white/30 px-3 py-1 text-sm dark:bg-slate-900/30">
            {x}
          </span>
        ))}
      </div>
    </div>
  );
}

