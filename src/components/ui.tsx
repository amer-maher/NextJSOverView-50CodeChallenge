import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-6xl px-4">{children}</div>;
}

export function Badge({
  children,
  tone = "neutral"
}: {
  children: ReactNode;
  tone?: "neutral" | "blue" | "amber" | "green";
}) {
  const tones: Record<string, string> = {
    neutral: "border-slate-300 bg-slate-100 text-slate-900",
    blue: "border-orange-300 bg-orange-100 text-orange-950",
    amber: "border-amber-300 bg-amber-100 text-amber-950",
    green: "border-emerald-300 bg-emerald-100 text-emerald-950"
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function Card({
  children,
  className = ""
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl border bg-[rgb(var(--card))] p-5 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export function SectionTitle({
  title,
  subtitle,
  actionHref,
  actionLabel
}: {
  title: string;
  subtitle?: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        {subtitle ? <p className="mt-1 text-sm text-[rgb(var(--muted))]">{subtitle}</p> : null}
      </div>
      {actionHref && actionLabel ? (
        <Link
          href={actionHref}
          className="inline-flex w-fit items-center justify-center rounded-xl border bg-white px-3 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
        >
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}

