import Link from "next/link";
import { Card, SectionTitle } from "@/components/ui";

export const metadata = {
  title: "Admin - Mini LMS"
};

export default function AdminHome() {
  return (
    <div className="space-y-4">
      <SectionTitle title="Admin" subtitle="إدارة الكورسات والدروس" />
      <Card className="flex items-center justify-between">
        <p className="text-sm text-[rgb(var(--muted))]">Courses CRUD</p>
        <Link className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700" href="/lms/admin/courses">
          Open
        </Link>
      </Card>
    </div>
  );
}

