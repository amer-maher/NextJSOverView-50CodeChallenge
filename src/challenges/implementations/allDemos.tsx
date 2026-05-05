import Link from "next/link";
import { Badge } from "@/components/ui";

function Box({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border bg-white/30 p-4 dark:bg-slate-900/30">
      <p className="text-sm font-semibold">{title}</p>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function DemoText({ lines }: { lines: string[] }) {
  return (
    <ul className="list-disc pr-5 text-sm text-[rgb(var(--muted))]">
      {lines.map((l) => (
        <li key={l}>{l}</li>
      ))}
    </ul>
  );
}

function Challenge01() {
  return (
    <div className="space-y-3">
      <DemoText
        lines={[
          "TypeScript + Tailwind + App Router",
          "تشغيل: npm install ثم npm run dev",
          "تأكد Tailwind ظاهر في الواجهة"
        ]}
      />
    </div>
  );
}

function Challenge04() {
  return (
    <div className="space-y-3">
      <p className="text-sm text-[rgb(var(--muted))]">
        Navbar الأساسي موجود في `layout.tsx` ويستخدم `next/link`.
      </p>
      <div className="flex flex-wrap gap-2">
        <Link className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white" href="/">
          Home
        </Link>
        <Link
          className="rounded-xl border bg-white/40 px-4 py-2 text-sm font-medium dark:bg-slate-900/40"
          href="/challenges"
        >
          Challenges
        </Link>
        <Link
          className="rounded-xl border bg-white/40 px-4 py-2 text-sm font-medium dark:bg-slate-900/40"
          href="/projects"
        >
          Projects
        </Link>
      </div>
    </div>
  );
}

function Challenge05() {
  return (
    <DemoText lines={["المطلوب: صفحات /about و /contact (App Router)"]} />
  );
}

function Challenge06() {
  return (
    <div className="space-y-2">
      <p className="text-sm text-[rgb(var(--muted))]">Root Layout موجود مع Header/Footer.</p>
      <Badge>src/app/layout.tsx</Badge>
    </div>
  );
}

function Challenge07() {
  return <DemoText lines={["المطلوب: Active nav باستخدام usePathname داخل Navbar"]} />;
}

function Challenge08() {
  return (
    <div className="space-y-3">
      <p className="text-sm text-[rgb(var(--muted))]">
        مثال route ديناميكي جاهز: صفحة تفاصيل التحدّي نفسها `/challenges/[id]`.
      </p>
      <div className="flex gap-2">
        <Link className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white" href="/challenges/1">
          /challenges/1
        </Link>
        <Link
          className="rounded-xl border bg-white/40 px-4 py-2 text-sm font-medium dark:bg-slate-900/40"
          href="/challenges/999"
        >
          /challenges/999
        </Link>
      </div>
    </div>
  );
}

function Challenge09() {
  return <DemoText lines={["المطلوب: إضافة loading.tsx داخل route مناسب (مثل /challenges/[id])"]} />;
}

function Challenge10() {
  return (
    <div className="space-y-2">
      <p className="text-sm text-[rgb(var(--muted))]">صفحة 404 موجودة.</p>
      <Link className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white" href="/does-not-exist">
        جرّب 404
      </Link>
    </div>
  );
}

function Challenge11() {
  return <DemoText lines={["المطلوب: metadata ثابت (title/description) في layout أو page"]} />;
}

function Challenge12() {
  return <DemoText lines={["المطلوب: next/image + إعداد remotePatterns للصور الخارجية"]} />;
}

function Challenge13() {
  return <DemoText lines={["المطلوب: next/font (مثل Inter) وتطبيقه على layout"]} />;
}

function Challenge18() {
  return <DemoText lines={["المطلوب: generateStaticParams لمسار ديناميكي"]} />;
}

function Challenge19() {
  return <DemoText lines={["المطلوب: Route Groups عبر (group) بدون تأثير على URL"]} />;
}

function Challenge20() {
  return <DemoText lines={["المطلوب: Layout متداخل لمسار dashboard"]} />;
}

function Challenge21() {
  return <DemoText lines={["المطلوب: فصل Server/Client components بشكل صحيح"]} />;
}

function Challenge22() {
  return <DemoText lines={["المطلوب: fetch cache + revalidate (شرح/تطبيق)"]} />;
}

function Challenge23() {
  return <DemoText lines={["المطلوب: Server Action form"]} />;
}

function Challenge24() {
  return <DemoText lines={["المطلوب: useFormStatus لعرض pending أثناء submit"]} />;
}

function Challenge25() {
  return <DemoText lines={["المطلوب: Route Handler GET/POST داخل app/api"]} />;
}

function Challenge26() {
  return <DemoText lines={["المطلوب: Middleware auth redirect لمسارات محمية"]} />;
}

function Challenge27() {
  return <DemoText lines={["المطلوب: Zod validation (schema + errors)"]} />;
}

function Challenge28() {
  return <DemoText lines={["المطلوب: Search + Pagination عبر query params"]} />;
}

function Challenge29() {
  return <DemoText lines={["المطلوب: Suspense + Streaming بصفحة فيها أجزاء async"]} />;
}

function Challenge30() {
  return <DemoText lines={["المطلوب: error.tsx boundary داخل route"]} />;
}

function Challenge31() {
  return <DemoText lines={["المطلوب: generateMetadata ديناميكي حسب params/data"]} />;
}

function Challenge32() {
  return <DemoText lines={["المطلوب: Prisma/Postgres أو Mock DB layer"]} />;
}

function Challenge33() {
  return <DemoText lines={["المطلوب: CRUD باستخدام Server Actions"]} />;
}

function Challenge34() {
  return (
    <Box title="Image upload validation (client)">
      <p className="text-sm text-[rgb(var(--muted))]">اختر صورة (تحقق نوع/حجم) — mock.</p>
      <input type="file" accept="image/*" className="mt-2 block w-full text-sm" />
      <p className="mt-2 text-xs text-[rgb(var(--muted))]">ملاحظة: validation الحقيقي يكون عبر onChange + checks.</p>
    </Box>
  );
}

function Challenge35() {
  return <DemoText lines={["المطلوب: i18n عربي/إنجليزي (routing + dir)"]} />;
}

function Challenge36() {
  return <DemoText lines={["المطلوب: Auth.js أو mock auth + حماية مسارات"]} />;
}

function Challenge37() {
  return <DemoText lines={["المطلوب: Role-based access (admin/user)"]} />;
}

function Challenge38() {
  return <DemoText lines={["المطلوب: Optimistic UI (تحديث فوري مع rollback عند الفشل)"]} />;
}

function Challenge39() {
  return <DemoText lines={["المطلوب: ISR عبر revalidate لصفحات محتوى"]} />;
}

function Challenge40() {
  return <DemoText lines={["المطلوب: Edge API route (runtime=edge)"]} />;
}

function Challenge41() {
  return <DemoText lines={["المطلوب: Multi-tenant routing"]} />;
}

function Challenge42() {
  return <DemoText lines={["المطلوب: Lighthouse optimization (performance/SEO/a11y)"]} />;
}

function Challenge43() {
  return <DemoText lines={["المطلوب: revalidatePath/tag بعد عمليات mutate"]} />;
}

function Challenge44() {
  return <DemoText lines={["المطلوب: Parallel Routes عبر @slot"]} />;
}

function Challenge45() {
  return <DemoText lines={["المطلوب: Intercepting Routes (Modal)"]} />;
}

function Challenge46() {
  return <DemoText lines={["المطلوب: Advanced forms + files"]} />;
}

function Challenge47() {
  return <DemoText lines={["المطلوب: Docker production build (Dockerfile)"]} />;
}

function Challenge48() {
  return <DemoText lines={["المطلوب: CI/CD checks (GitHub Actions)"]} />;
}

function Challenge49() {
  return <DemoText lines={["المطلوب: Security headers عبر next.config headers()"]} />;
}

function Challenge50() {
  return <DemoText lines={["المطلوب: Health check endpoint + logs"]} />;
}

// These 6 are already implemented as separate files (kept for quality demos)
export function AllChallengesDemos({ id }: { id: number }) {
  switch (id) {
    case 1:
      return <Challenge01 />;
    case 4:
      return <Challenge04 />;
    case 5:
      return <Challenge05 />;
    case 6:
      return <Challenge06 />;
    case 7:
      return <Challenge07 />;
    case 8:
      return <Challenge08 />;
    case 9:
      return <Challenge09 />;
    case 10:
      return <Challenge10 />;
    case 11:
      return <Challenge11 />;
    case 12:
      return <Challenge12 />;
    case 13:
      return <Challenge13 />;
    case 18:
      return <Challenge18 />;
    case 19:
      return <Challenge19 />;
    case 20:
      return <Challenge20 />;
    case 21:
      return <Challenge21 />;
    case 22:
      return <Challenge22 />;
    case 23:
      return <Challenge23 />;
    case 24:
      return <Challenge24 />;
    case 25:
      return <Challenge25 />;
    case 26:
      return <Challenge26 />;
    case 27:
      return <Challenge27 />;
    case 28:
      return <Challenge28 />;
    case 29:
      return <Challenge29 />;
    case 30:
      return <Challenge30 />;
    case 31:
      return <Challenge31 />;
    case 32:
      return <Challenge32 />;
    case 33:
      return <Challenge33 />;
    case 34:
      return <Challenge34 />;
    case 35:
      return <Challenge35 />;
    case 36:
      return <Challenge36 />;
    case 37:
      return <Challenge37 />;
    case 38:
      return <Challenge38 />;
    case 39:
      return <Challenge39 />;
    case 40:
      return <Challenge40 />;
    case 41:
      return <Challenge41 />;
    case 42:
      return <Challenge42 />;
    case 43:
      return <Challenge43 />;
    case 44:
      return <Challenge44 />;
    case 45:
      return <Challenge45 />;
    case 46:
      return <Challenge46 />;
    case 47:
      return <Challenge47 />;
    case 48:
      return <Challenge48 />;
    case 49:
      return <Challenge49 />;
    case 50:
      return <Challenge50 />;
    default:
      return null;
  }
}

