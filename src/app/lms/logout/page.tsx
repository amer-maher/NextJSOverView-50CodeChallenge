import { logoutAction } from "@/lib/lms/actions";

export default function LogoutPage() {
  return (
    <form action={logoutAction}>
      <button className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700">
        Logout
      </button>
    </form>
  );
}

