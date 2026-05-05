import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./../styles/globals.css";
import { Container } from "@/components/ui";
import ActiveNav from "@/components/ActiveNav";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Next.js Overview + 50 Challenges",
  description: "صفحة عرض للتحديات الـ 50 + مشروعين نهائيين (Mini LMS و eCommerce)."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={inter.className}>
        <header className="sticky top-0 z-20 border-b bg-[rgb(var(--bg))]/80 backdrop-blur">
          <Container>
            <div className="flex h-16 items-center justify-between gap-3">
              <Link href="/" className="font-semibold tracking-tight">
                Next.js Training Plan
              </Link>
              <ActiveNav />
            </div>
          </Container>
        </header>

        <main className="py-10">
          <Container>{children}</Container>
        </main>

        <footer className="border-t py-8">
          <Container>
            <p className="text-sm text-[rgb(var(--muted))]">
              مبني بـ Next.js App Router + TypeScript + Tailwind. (عرض خطة التدريب: 50 تحدّي + مشروعين)
            </p>
          </Container>
        </footer>
      </body>
    </html>
  );
}

