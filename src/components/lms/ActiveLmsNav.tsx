"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = {
  href: string;
  label: string;
  icon: React.ReactNode;
};

function isActive(pathname: string, href: string) {
  if (href === "/lms") return pathname === "/lms";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function ActiveLmsNav({ items }: { items: Item[] }) {
  const pathname = usePathname();
  return (
    <nav className="grid gap-1">
      {items.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={[
              "flex items-center gap-3 rounded-2xl px-3 py-2 text-sm transition",
              active
                ? "bg-orange-600 text-white"
                : "text-[rgb(var(--muted))] hover:bg-black/5 hover:text-[rgb(var(--fg))] dark:hover:bg-white/5"
            ].join(" ")}
          >
            <span className={active ? "text-white" : "text-[rgb(var(--muted))]"}>{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

