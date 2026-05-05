import Link from "next/link";
import { Container } from "@/components/ui";
import { IconBook, IconGrid, IconHome, IconShield } from "@/components/lms/icons";
import { isAuthed, getRole } from "@/lib/lms/session";
import ActiveLmsNav from "@/components/lms/ActiveLmsNav";

type NavItem = {
  href: string;
  label: string;
  icon: React.ReactNode;
  requiresAuth?: boolean;
  requiresAdmin?: boolean;
};

const NAV: NavItem[] = [
  { href: "/lms", label: "الرئيسية", icon: <IconHome className="h-5 w-5" /> },
  { href: "/lms/courses", label: "الكورسات", icon: <IconBook className="h-5 w-5" /> },
  { href: "/lms/dashboard", label: "لوحة الطالب", icon: <IconGrid className="h-5 w-5" />, requiresAuth: true },
  { href: "/lms/admin/courses", label: "الإدارة", icon: <IconShield className="h-5 w-5" />, requiresAdmin: true }
];

function TopPill({ authed, role }: { authed: boolean; role: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="rounded-full border bg-white/30 px-3 py-1 text-xs text-[rgb(var(--muted))] dark:bg-slate-900/30">
        {authed ? `role: ${role}` : "guest"}
      </span>
      {!authed ? (
        <Link className="rounded-xl bg-orange-600 px-3 py-2 text-sm font-medium text-white" href="/lms/login">
          تسجيل الدخول
        </Link>
      ) : (
        <Link
          className="rounded-xl border bg-white px-3 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
          href="/lms/logout"
        >
          تسجيل الخروج
        </Link>
      )}
    </div>
  );
}

export default function LmsShell({ children }: { children: React.ReactNode }) {
  const authed = isAuthed();
  const role = authed ? getRole() : "guest";

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <div className="border-b bg-[rgb(var(--bg))]/70 backdrop-blur">
        <Container>
          <div className="flex min-h-16 flex-wrap items-center justify-between gap-3 py-3">
            <Link href="/lms" className="flex items-center gap-2 font-semibold tracking-tight">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-orange-600 text-white">
                LMS
              </span>
              <span>Mini LMS</span>
            </Link>
            <TopPill authed={authed} role={role} />
          </div>
        </Container>
      </div>

      <Container>
        <div className="grid gap-4 py-6 lg:grid-cols-[280px_1fr]">
          <aside className="rounded-3xl border bg-[rgb(var(--card))] p-3">
            <ActiveLmsNav
              items={NAV.filter((x) => {
                if (x.requiresAdmin) return authed && role === "admin";
                if (x.requiresAuth) return authed;
                return true;
              })}
            />
          </aside>
          <div className="min-w-0">{children}</div>
        </div>
      </Container>
    </div>
  );
}

