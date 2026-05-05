export default function LoadingChallenge() {
  return (
    <div className="rounded-2xl border bg-[rgb(var(--card))] p-6">
      <p className="text-sm text-[rgb(var(--muted))]">Loading…</p>
      <div className="mt-4 h-2 w-56 animate-pulse rounded-full bg-slate-200/60 dark:bg-slate-700/60" />
      <div className="mt-3 h-2 w-72 animate-pulse rounded-full bg-slate-200/60 dark:bg-slate-700/60" />
    </div>
  );
}

