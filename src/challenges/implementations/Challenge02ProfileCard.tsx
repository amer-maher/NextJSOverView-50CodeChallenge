import Image from "next/image";
import { Badge } from "@/components/ui";

export default function Challenge02ProfileCard() {
  return (
    <div className="mx-auto max-w-xl">
      <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-bl from-orange-500/10 via-transparent to-amber-500/10 p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 overflow-hidden rounded-2xl border bg-white/40 dark:bg-slate-900/40">
              <Image
                src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=256&q=60"
                alt="Avatar"
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-lg font-semibold">Amer</p>
              <p className="text-sm text-[rgb(var(--muted))]">Next.js Developer</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 sm:mr-auto">
            <Badge tone="green">React</Badge>
            <Badge tone="blue">Next.js</Badge>
            <Badge tone="amber">TypeScript</Badge>
          </div>
        </div>

        <p className="mt-4 text-sm text-[rgb(var(--muted))]">
          Profile card بسيطة: صورة + اسم + وصف + Skills badges. (يمكنك تعديلها لتكون ديناميكية من props).
        </p>
      </div>
    </div>
  );
}

