import LmsShell from "@/components/lms/LmsShell";

export const metadata = {
  title: "Mini LMS",
  description: "Mini LMS / Course Dashboard"
};

export default function LmsLayout({ children }: { children: React.ReactNode }) {
  return <LmsShell>{children}</LmsShell>;
}

