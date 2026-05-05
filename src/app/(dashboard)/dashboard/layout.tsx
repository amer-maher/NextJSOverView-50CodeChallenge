import Link from "next/link";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
      <aside className="rounded-2xl border bg-[rgb(var(--card))] p-4">
        <p className="text-sm font-semibold">Dashboard</p>
        <nav className="mt-3 grid gap-1 text-sm">
          <Link className="rounded-xl px-3 py-2 hover:bg-black/5 dark:hover:bg-white/5" href="/dashboard">
            Overview
          </Link>
          <Link
            className="rounded-xl px-3 py-2 hover:bg-black/5 dark:hover:bg-white/5"
            href="/dashboard/settings"
          >
            Settings
          </Link>
          <Link
            className="rounded-xl px-3 py-2 hover:bg-black/5 dark:hover:bg-white/5"
            href="/dashboard/boom"
          >
            Error demo
          </Link>
        </nav>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

