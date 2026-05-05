export type ChallengeLevel = "B" | "I" | "A";

export type ChallengeDetails = {
  objective: string;
  acceptance: string[];
  hints: string[];
};

export type Challenge = {
  id: number;
  level: ChallengeLevel;
  title: string;
  summary: string;
  details: ChallengeDetails;
};

export const CHALLENGES: Challenge[] = [
  {
    id: 1,
    level: "B",
    title: "Create app: TS + Tailwind",
    summary: "تجهيز مشروع Next.js App Router مع TypeScript وTailwind.",
    details: {
      objective: "تبدأ مشروع جاهز للتطوير مع App Router وتهيئة Tailwind وTypeScript.",
      acceptance: ["يعمل npm run dev بدون أخطاء", "Tailwind شغال على الصفحة", "هيكل src/app موجود"],
      hints: ["استخدم App Router", "تأكد من إعداد `globals.css` و`tailwind.config`"]
    }
  },
  {
    id: 2,
    level: "B",
    title: "Profile Card in app/page",
    summary: "كرت بروفايل بسيط: صورة + اسم + وصف + badges.",
    details: {
      objective: "تبني UI component بسيط مع responsive layout.",
      acceptance: ["يظهر Avatar + Name + Role", "تصميم responsive", "استخدام Tailwind classes"],
      hints: ["استخدم `next/image` أو صورة محلية", "خلّي الكرت قابل لإعادة الاستخدام عبر props"]
    }
  },
  {
    id: 3,
    level: "B",
    title: "Reusable Button/Card/Badge",
    summary: "إنشاء مكونات UI قابلة لإعادة الاستخدام.",
    details: {
      objective: "تفصل UI components وتعيد استخدامها بأكثر من مكان.",
      acceptance: ["Button بvariants", "Card container", "Badge بألوان"],
      hints: ["ابدأ بprops بسيطة مثل variant/tone", "خلّي className قابل للتمديد"]
    }
  },
  {
    id: 4,
    level: "B",
    title: "Navbar using Link",
    summary: "Navbar بروابط داخلية باستخدام next/link.",
    details: {
      objective: "تبني تنقل داخلي بدون full reload.",
      acceptance: ["روابط تعمل", "Active state (اختياري)", "Responsive spacing"],
      hints: ["استخدم `Link`", "حط navbar داخل layout"]
    }
  },
  {
    id: 5,
    level: "B",
    title: "Pages: Home/About/Contact",
    summary: "إنشاء صفحات بسيطة داخل App Router.",
    details: {
      objective: "تفهم هيكل routing في Next.js.",
      acceptance: ["صفحات / /about /contact تعمل", "كل صفحة لها عنوان واضح"],
      hints: ["كل route = folder + page.tsx"]
    }
  },
  {
    id: 6,
    level: "B",
    title: "Root Layout + Header/Footer",
    summary: "Layout ثابت مع Header/Footer.",
    details: {
      objective: "توحد الواجهة على كل الصفحات.",
      acceptance: ["Header يظهر بكل الصفحات", "Footer يظهر بكل الصفحات"],
      hints: ["استخدم `src/app/layout.tsx`", "استعمل Container component"]
    }
  },
  {
    id: 7,
    level: "B",
    title: "Active nav with usePathname",
    summary: "تمييز الرابط الحالي في الـ Navbar.",
    details: {
      objective: "تعرف الصفحة الحالية وتغير ستايل الرابط.",
      acceptance: ["الرابط الحالي يتغير لونه", "بدون إعادة تحميل"],
      hints: ["استخدم `usePathname()` داخل Client Component"]
    }
  },
  {
    id: 8,
    level: "B",
    title: "Dynamic route [id]",
    summary: "Route ديناميكي يعرض محتوى حسب id.",
    details: {
      objective: "تفهم params وتتعامل معها.",
      acceptance: ["route مثل /items/1 يعرض id", "يتعامل مع id غير صحيح (notFound)"],
      hints: ["استخدم `params`", "استخدم `notFound()`"]
    }
  },
  {
    id: 9,
    level: "B",
    title: "loading.tsx",
    summary: "إضافة Loading UI أثناء التحميل.",
    details: {
      objective: "تعرض skeleton أو رسالة Loading تلقائيًا.",
      acceptance: ["loading.tsx موجود", "يظهر أثناء التحميل"],
      hints: ["ضع `loading.tsx` داخل route folder"]
    }
  },
  {
    id: 10,
    level: "B",
    title: "not-found.tsx",
    summary: "صفحة 404 خاصة.",
    details: {
      objective: "تخصص تجربة المستخدم عند الروابط الخاطئة.",
      acceptance: ["not-found.tsx موجود", "روابط رجوع للصفحة الرئيسية"],
      hints: ["استخدم `not-found.tsx` في app root أو داخل route"]
    }
  },
  {
    id: 11,
    level: "B",
    title: "Static metadata",
    summary: "إعداد metadata ثابت للصفحات.",
    details: {
      objective: "تحسن SEO عبر title/description.",
      acceptance: ["metadata موجود في صفحة أو layout", "title/description يظهر في head"],
      hints: ["استخدم export const metadata"]
    }
  },
  {
    id: 12,
    level: "B",
    title: "next/image optimization",
    summary: "استخدام next/image لتحسين الصور.",
    details: {
      objective: "تفهم تحسين الصور والقيود على remote domains.",
      acceptance: ["Image component مستخدم", "إعداد remotePatterns إذا كانت صورة خارجية"],
      hints: ["حدث `next.config.ts` للـ remotePatterns"]
    }
  },
  {
    id: 13,
    level: "B",
    title: "next/font",
    summary: "استخدام next/font لتحميل خط بكفاءة.",
    details: {
      objective: "تضيف خط Google/Local بدون FOUT كبير.",
      acceptance: ["خط مفعل على body", "بدون import CSS خارجي للخط"],
      hints: ["جرب `Inter` أو `Cairo` (حسب توفر)"]
    }
  },
  {
    id: 14,
    level: "B",
    title: "Client Counter",
    summary: "Counter بسيط باستخدام useState.",
    details: {
      objective: "تفهم Client Components والتفاعل.",
      acceptance: ["زر +1 و -1", "Reset", "UI واضح"],
      hints: ["لا تنسى `\"use client\"`"]
    }
  },
  {
    id: 15,
    level: "B",
    title: "Contact form validation",
    summary: "فورم تواصل مع validation على الواجهة.",
    details: {
      objective: "تبني form validations بدون backend.",
      acceptance: ["Errors تظهر بعد blur أو submit", "منع submit إذا فيه أخطاء"],
      hints: ["Regex بسيط للإيميل", "استعمل touched state"]
    }
  },
  {
    id: 16,
    level: "B",
    title: "Search with query string",
    summary: "بحث يكتب/يقرأ من query string.",
    details: {
      objective: "تفهم URL state وتزامنه مع UI.",
      acceptance: ["?q=... يفلتر النتائج", "زر reset يمسح query"],
      hints: ["useSearchParams + useRouter + usePathname"]
    }
  },
  {
    id: 17,
    level: "B",
    title: "Fetch API in Server Component",
    summary: "جلب بيانات داخل Server Component (أو mock).",
    details: {
      objective: "تفهم إن server components تقدر تعمل async/await مباشرة.",
      acceptance: ["يعرض list من بيانات", "بدون useEffect"],
      hints: ["استخدم mock data إذا الشبكة غير متاحة"]
    }
  },
  {
    id: 18,
    level: "B",
    title: "generateStaticParams blog",
    summary: "توليد صفحات static لمسارات ديناميكية.",
    details: {
      objective: "تفهم SSG لمسارات ديناميكية.",
      acceptance: ["generateStaticParams موجود", "يولد IDs ثابتة"],
      hints: ["ارجع array من params كـ strings"]
    }
  },
  {
    id: 19,
    level: "I",
    title: "Route Groups",
    summary: "تنظيم routes عبر (group) بدون تأثير على URL.",
    details: {
      objective: "ترتب هيكل app بدون تغيير الرابط.",
      acceptance: ["وجود (group) folder", "URL النهائي لا يحتوي اسم group"],
      hints: ["اسم folder بين أقواس مثل `(dashboard)`"]
    }
  },
  {
    id: 20,
    level: "I",
    title: "Nested dashboard layout",
    summary: "Layouts متداخلة لمنطقة dashboard.",
    details: {
      objective: "تفصل Layout للـ dashboard عن باقي الموقع.",
      acceptance: ["layout داخلي للداشبورد", "sidebar ثابت (اختياري)"],
      hints: ["ضع `layout.tsx` داخل route الفرعي"]
    }
  },
  {
    id: 21,
    level: "I",
    title: "Server vs Client split",
    summary: "تقسيم صحيح بين Server/Client components.",
    details: {
      objective: "تقلل حجم الجافاسكربت بالمتصفح.",
      acceptance: ["المكونات التفاعلية فقط Client", "الباقي Server"],
      hints: ["ابدأ Server افتراضيًا واصعد client boundary فقط عند الحاجة"]
    }
  },
  {
    id: 22,
    level: "I",
    title: "fetch cache/revalidate",
    summary: "التحكم بكاش fetch وإعادة التحقق.",
    details: {
      objective: "تفهم caching في Next.js.",
      acceptance: ["عرض توضيح لخيارات cache/revalidate", "مثال revalidate رقم/disabled"],
      hints: ["في demo رح نستخدم mock + شرح بدل شبكة"]
    }
  },
  {
    id: 23,
    level: "I",
    title: "Server Action form",
    summary: "فورم يستخدم Server Action (mock).",
    details: {
      objective: "تفهم إرسال بيانات للسيرفر بدون API route.",
      acceptance: ["form يرسل ويعرض نتيجة", "حالة نجاح/خطأ"],
      hints: ["Server Action = function async داخل Server Component"]
    }
  },
  {
    id: 24,
    level: "I",
    title: "useFormStatus pending",
    summary: "إظهار pending state أثناء submit.",
    details: {
      objective: "تضيف UX ممتاز للفورم.",
      acceptance: ["زر submit يتغير أثناء الإرسال", "يمنع double submit"],
      hints: ["useFormStatus ضمن form/action context"]
    }
  },
  {
    id: 25,
    level: "I",
    title: "Route Handler GET/POST",
    summary: "إنشاء API endpoint بسيط عبر Route Handler.",
    details: {
      objective: "تبني endpoint داخل Next.js app.",
      acceptance: ["GET يرجع JSON", "POST يستقبل JSON ويرجع نتيجة"],
      hints: ["ضع `route.ts` داخل `app/api/...`"]
    }
  },
  {
    id: 26,
    level: "I",
    title: "Middleware auth redirect",
    summary: "Middleware يعيد توجيه غير المسجلين.",
    details: {
      objective: "تفهم middleware وmatchers.",
      acceptance: ["redirect عند غياب cookie/session", "matchers للصفحات المحمية"],
      hints: ["`middleware.ts` في root", "استخدم NextResponse.redirect"]
    }
  },
  {
    id: 27,
    level: "I",
    title: "Zod validation",
    summary: "Validation باستخدام Zod (شرح + mock).",
    details: {
      objective: "تعرف schema validation للمدخلات.",
      acceptance: ["يوجد مثال schema", "errors واضحة للمستخدم"],
      hints: ["إذا ما في Zod مثبت، demo رح يكون بسيط/بدون dependency"]
    }
  },
  {
    id: 28,
    level: "I",
    title: "Search + Pagination",
    summary: "بحث مع pagination عبر query params.",
    details: {
      objective: "تبني لستة مع صفحات متعددة.",
      acceptance: ["next/prev", "page param", "يعمل مع query"],
      hints: ["خلي state في URL"]
    }
  },
  {
    id: 29,
    level: "I",
    title: "Suspense + Streaming",
    summary: "عرض تدريجي للصفحة عبر Suspense.",
    details: {
      objective: "تفهم streaming وتحسين perceived performance.",
      acceptance: ["fallback يظهر", "جزء من الصفحة يظهر قبل جزء آخر"],
      hints: ["قسم data fetching لمكونات async مستقلة"]
    }
  },
  {
    id: 30,
    level: "I",
    title: "error.tsx boundary",
    summary: "Error boundary لكل route.",
    details: {
      objective: "تعالج أخطاء runtime داخل route.",
      acceptance: ["error.tsx موجود", "زر retry (اختياري)"],
      hints: ["استخدم error.tsx داخل folder"]
    }
  },
  {
    id: 31,
    level: "I",
    title: "Dynamic generateMetadata",
    summary: "Metadata ديناميكي حسب params/data.",
    details: {
      objective: "تحسن SEO لصفحات ديناميكية مثل blog/product.",
      acceptance: ["generateMetadata async", "title يتغير حسب id"],
      hints: ["استخدم params + fetch/mock data"]
    }
  },
  {
    id: 32,
    level: "I",
    title: "Prisma/Postgres mock",
    summary: "طبقة DB (Prisma/Postgres) أو mock repository.",
    details: {
      objective: "تفصل data layer عن UI.",
      acceptance: ["وجود lib/db (mock) أو prisma", "عمليات get/list واضحة"],
      hints: ["للتجربة بدون DB استخدم in-memory array"]
    }
  },
  {
    id: 33,
    level: "I",
    title: "CRUD with Actions",
    summary: "CRUD بسيط باستخدام Server Actions.",
    details: {
      objective: "تعمل create/update/delete بدون API client.",
      acceptance: ["Create item", "Delete item", "UI يحدث بعد العملية"],
      hints: ["ابدأ بـ in-memory store (demo)"]
    }
  },
  {
    id: 34,
    level: "I",
    title: "Image upload validation",
    summary: "التحقق من ملف الصورة (نوع/حجم) قبل الرفع.",
    details: {
      objective: "تمنع ملفات غير صالحة وتجربة UX واضحة.",
      acceptance: ["reject غير image", "حد حجم", "رسائل خطأ"],
      hints: ["File input + client validation", "Server validation عند الحاجة"]
    }
  },
  {
    id: 35,
    level: "I",
    title: "Arabic/English i18n",
    summary: "صفحات عربية/إنجليزية (مبدئيًا).",
    details: {
      objective: "تبني أساس i18n بالـ routing.",
      acceptance: ["مسار /ar و /en (أو locale param)", "dir rtl/ltr حسب اللغة"],
      hints: ["ابدأ بـ segment ديناميكي `[locale]`"]
    }
  },
  {
    id: 36,
    level: "I",
    title: "Auth.js or mock auth",
    summary: "تسجيل دخول (Mock) أو Auth.js.",
    details: {
      objective: "تفهم جلسة المستخدم وحماية المسارات.",
      acceptance: ["login/logout", "حماية صفحة", "إظهار حالة المستخدم"],
      hints: ["ابدأ بـ mock cookie/session store"]
    }
  },
  {
    id: 37,
    level: "A",
    title: "Role-based access",
    summary: "صلاحيات حسب الدور (admin/user).",
    details: {
      objective: "تحمي أجزاء من الواجهة حسب role.",
      acceptance: ["admin فقط يشوف admin page", "رسالة ممنوع الوصول لغير admin"],
      hints: ["role ضمن session", "استخدم middleware أو server checks"]
    }
  },
  {
    id: 38,
    level: "A",
    title: "Optimistic UI",
    summary: "تحديث UI قبل نجاح العملية (optimistic).",
    details: {
      objective: "تجربة أسرع للمستخدم.",
      acceptance: ["إضافة عنصر يظهر فورًا", "rollback عند فشل mock"],
      hints: ["استخدم state محلي + simulate latency"]
    }
  },
  {
    id: 39,
    level: "A",
    title: "ISR content pages",
    summary: "ISR (Incremental Static Regeneration) لصفحات محتوى.",
    details: {
      objective: "توازن بين السرعة وتحديث المحتوى.",
      acceptance: ["شرح revalidate", "مثال page مع revalidate value"],
      hints: ["استخدم `export const revalidate = ...`"]
    }
  },
  {
    id: 40,
    level: "A",
    title: "Edge API route",
    summary: "Route handler يعمل على edge runtime (شرح).",
    details: {
      objective: "تفهم الفرق بين node runtime وedge.",
      acceptance: ["وجود route مع runtime=edge", "يرجع JSON"],
      hints: ["`export const runtime = \"edge\"`"]
    }
  },
  {
    id: 41,
    level: "A",
    title: "Multi-tenant routing",
    summary: "Routing حسب tenant (مثل subdomain أو param).",
    details: {
      objective: "تدعم أكثر من عميل بنفس التطبيق.",
      acceptance: ["tenant param يغير بيانات/ألوان", "fallback لtenant غير معروف"],
      hints: ["ابدأ بـ segment `[tenant]`"]
    }
  },
  {
    id: 42,
    level: "A",
    title: "Lighthouse optimization",
    summary: "تحسين الأداء/SEO/Accessibility.",
    details: {
      objective: "ترفع نتيجة Lighthouse.",
      acceptance: ["صور محسنة", "تقليل JS على العميل", "metadata مناسب"],
      hints: ["next/image", "server components", "fonts عبر next/font"]
    }
  },
  {
    id: 43,
    level: "A",
    title: "revalidatePath/tag",
    summary: "إعادة التحقق بعد عمليات mutate.",
    details: {
      objective: "تحدث الصفحة بعد CRUD.",
      acceptance: ["شرح revalidatePath/tag", "استخدام بعد action (mock)"],
      hints: ["تستخدم داخل Server Action/Route Handler"]
    }
  },
  {
    id: 44,
    level: "A",
    title: "Parallel Routes",
    summary: "عرض أكثر من route slot بنفس الصفحة.",
    details: {
      objective: "تفهم `@slot` في App Router.",
      acceptance: ["هيكل @slot موجود", "صفحة تجمع sections"],
      hints: ["ابدأ بمثال بسيط (layout + slots)"]
    }
  },
  {
    id: 45,
    level: "A",
    title: "Intercepting modal routes",
    summary: "فتح route داخل Modal بدون مغادرة الصفحة.",
    details: {
      objective: "تحسن UX للـ details داخل modal.",
      acceptance: ["route مع (.) أو (..)", "modal يظهر فوق الصفحة"],
      hints: ["استخدم Intercepting Routes patterns"]
    }
  },
  {
    id: 46,
    level: "A",
    title: "Advanced forms + files",
    summary: "فورم متقدم مع ملفات + validations.",
    details: {
      objective: "إدارة files + progress + errors.",
      acceptance: ["file input", "validation", "preview (اختياري)"],
      hints: ["ابدأ بالتحقق على العميل، ثم أضف سيرفر لاحقًا"]
    }
  },
  {
    id: 47,
    level: "A",
    title: "Docker production build",
    summary: "Dockerfile لتشغيل production build.",
    details: {
      objective: "تبني image وتشغل app ببيئة production.",
      acceptance: ["Dockerfile multi-stage", "next build ثم next start"],
      hints: ["استخدم node:alpine", "انسخ .next وpublic وpackage.json"]
    }
  },
  {
    id: 48,
    level: "A",
    title: "CI/CD checks",
    summary: "إعداد GitHub Actions لتشغيل lint/build.",
    details: {
      objective: "تضمن جودة الكود قبل الدمج.",
      acceptance: ["workflow يشغل npm ci + lint + build", "يشتغل على PRs"],
      hints: ["ابدأ بـ node setup + cache"]
    }
  },
  {
    id: 49,
    level: "A",
    title: "Security headers",
    summary: "إضافة security headers الأساسية.",
    details: {
      objective: "تحسن أمن التطبيق بإعدادات بسيطة.",
      acceptance: ["إضافة headers مثل CSP/Frame options (مبدئيًا)", "شرح تأثيرها"],
      hints: ["استخدم `headers()` في next.config"]
    }
  },
  {
    id: 50,
    level: "A",
    title: "Health check + logs",
    summary: "Endpoint health + logging أساسي.",
    details: {
      objective: "تسهل مراقبة التطبيق بالإنتاج.",
      acceptance: ["GET /api/health يعيد ok", "تسجيل حدث بسيط (console)"],
      hints: ["ابدأ بـ route handler بسيط"]
    }
  }
];

export function getChallenge(id: number) {
  return CHALLENGES.find((c) => c.id === id);
}

