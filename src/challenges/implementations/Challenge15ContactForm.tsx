"use client";

import { useMemo, useState } from "react";

type FormState = {
  name: string;
  email: string;
  message: string;
};

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export default function Challenge15ContactForm() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [touched, setTouched] = useState<Record<keyof FormState, boolean>>({
    name: false,
    email: false,
    message: false
  });
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = "الاسم مطلوب";
    if (!form.email.trim()) e.email = "الإيميل مطلوب";
    else if (!isEmail(form.email)) e.email = "الإيميل غير صحيح";
    if (!form.message.trim()) e.message = "الرسالة مطلوبة";
    else if (form.message.trim().length < 10) e.message = "الرسالة قصيرة جدًا (10 أحرف على الأقل)";
    return e;
  }, [form]);

  const canSubmit = Object.keys(errors).length === 0;

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    setSubmitted(true);
    setTouched({ name: true, email: true, message: true });
    if (!canSubmit) return;
    // mock submit
    setTimeout(() => {
      alert("تم الإرسال (mock).");
    }, 150);
  };

  const fieldClass =
    "mt-1 w-full rounded-xl border bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-orange-500/40";

  return (
    <div className="space-y-4">
      <p className="text-sm text-[rgb(var(--muted))]">
        Contact form مع Validation على الواجهة (بدون مكتبات).
      </p>

      <form onSubmit={onSubmit} className="grid gap-3">
        <div>
          <label className="text-xs text-[rgb(var(--muted))]">الاسم</label>
          <input
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            onBlur={() => setTouched((t) => ({ ...t, name: true }))}
            className={fieldClass}
            placeholder="اسمك"
          />
          {touched.name && errors.name ? (
            <p className="mt-1 text-xs text-red-600">{errors.name}</p>
          ) : null}
        </div>

        <div>
          <label className="text-xs text-[rgb(var(--muted))]">الإيميل</label>
          <input
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            className={fieldClass}
            placeholder="name@example.com"
            inputMode="email"
          />
          {touched.email && errors.email ? (
            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
          ) : null}
        </div>

        <div>
          <label className="text-xs text-[rgb(var(--muted))]">الرسالة</label>
          <textarea
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            onBlur={() => setTouched((t) => ({ ...t, message: true }))}
            className={`${fieldClass} min-h-28`}
            placeholder="اكتب رسالتك..."
          />
          {touched.message && errors.message ? (
            <p className="mt-1 text-xs text-red-600">{errors.message}</p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="submit"
            className={`rounded-xl px-4 py-2 text-sm font-medium text-white ${
              canSubmit ? "bg-orange-600 hover:bg-orange-700" : "bg-slate-400 cursor-not-allowed"
            }`}
          >
            إرسال
          </button>
          <button
            type="button"
            className="rounded-xl border bg-white/40 px-4 py-2 text-sm font-medium hover:bg-white/60 dark:bg-slate-900/40 dark:hover:bg-slate-900/60"
            onClick={() => {
              setForm({ name: "", email: "", message: "" });
              setTouched({ name: false, email: false, message: false });
              setSubmitted(false);
            }}
          >
            تفريغ
          </button>
          {submitted && !canSubmit ? (
            <span className="text-xs text-red-600">في أخطاء، راجع الحقول.</span>
          ) : null}
        </div>
      </form>
    </div>
  );
}

