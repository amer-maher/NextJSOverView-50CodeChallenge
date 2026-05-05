import { Card, SectionTitle } from "@/components/ui";
import { loginAction } from "@/lib/lms/actions";

export const metadata = {
  title: "Login - Mini LMS"
};

export default function LmsLoginPage() {
  return (
    <div className="mx-auto max-w-lg space-y-4">
      <SectionTitle title="Login" subtitle="Mock login" />
      <Card>
        <form action={loginAction} className="space-y-4">
          <div>
            <label className="text-xs text-[rgb(var(--muted))]">Role</label>
            <select
              name="role"
              defaultValue="student"
              className="mt-1 w-full rounded-xl border bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500/40"
            >
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <button className="w-full rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700">
            Continue
          </button>
        </form>
      </Card>
    </div>
  );
}

