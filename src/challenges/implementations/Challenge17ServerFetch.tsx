async function getMockData() {
  // simulate "fetch" in a Server Component without relying on external network
  await new Promise((r) => setTimeout(r, 150));
  return [
    { id: 1, title: "Server Components", note: "يشتغل على السيرفر افتراضيًا" },
    { id: 2, title: "Caching", note: "تتحكم فيه بـ fetch options / revalidate" },
    { id: 3, title: "Streaming", note: "مع Suspense تقدر تعمل progressive rendering" }
  ];
}

export default async function Challenge17ServerFetch() {
  const data = await getMockData();
  return (
    <div className="space-y-3">
      <p className="text-sm text-[rgb(var(--muted))]">
        هذا مثال “Fetch” داخل Server Component (mock data بدون شبكة).
      </p>
      <ul className="grid gap-2">
        {data.map((x) => (
          <li key={x.id} className="rounded-2xl border bg-white/30 p-4 dark:bg-slate-900/30">
            <p className="font-medium">{x.title}</p>
            <p className="mt-1 text-sm text-[rgb(var(--muted))]">{x.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

