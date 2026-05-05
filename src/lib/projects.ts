export type Project = {
  slug: "mini-lms" | "ecommerce-storefront";
  title: string;
  short: string;
  scope: string[];
  tech: string[];
  deliverables: string[];
};

export const PROJECTS: Project[] = [
  {
    slug: "mini-lms",
    title: "Mini LMS / Course Dashboard",
    short: "لوحة كورسات مصغّرة: دخول، داشبورد، كورسات ودروس وتقدّم واختبار وإدارة.",
    scope: [
      "Landing Page",
      "Auth (Auth.js أو mock)",
      "Dashboard",
      "Courses + Lessons",
      "Progress + Quiz",
      "Admin CRUD",
      "SEO للصفحات العامة"
    ],
    tech: [
      "Next.js App Router",
      "TypeScript",
      "Tailwind",
      "Server Actions",
      "Prisma/Postgres أو Mock DB"
    ],
    deliverables: ["Repo + README", "env.example", "Screenshots", "Demo link (إن أمكن)"]
  },
  {
    slug: "ecommerce-storefront",
    title: "eCommerce / SaaS Storefront",
    short: "متجر/واجهة SaaS: منتجات، تصنيفات، بحث، سلة، تفاصيل منتج، وإدارة منتجات.",
    scope: [
      "Products + Categories",
      "Search",
      "Product details",
      "Cart",
      "Checkout mock",
      "Admin products",
      "Optimized images",
      "SEO"
    ],
    tech: [
      "Next.js App Router",
      "Route Handlers/Actions",
      "Validation",
      "Image handling",
      "Metadata + Caching",
      "Deployment plan"
    ],
    deliverables: [
      "Repo + build ناجح",
      "UI responsive",
      "Basic security headers",
      "Health check"
    ]
  }
];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}

