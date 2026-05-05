import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, SectionTitle } from "@/components/ui";
import { getCourse } from "@/lib/lms/store";
import { getQuizResults } from "@/lib/lms/session";
import { submitQuizFromFormAction } from "@/lib/lms/actions";

export default async function QuizPage({ params }: { params: { courseId: string } }) {
  const course = await getCourse(params.courseId);
  if (!course) notFound();

  const results = getQuizResults();
  const last = results[course.id];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-sm text-[rgb(var(--muted))]">{course.title}</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">Quiz</h1>
        </div>
        <Link
          href={`/lms/courses/${course.id}`}
          className="rounded-xl border bg-white px-4 py-2 text-sm font-medium text-slate-900 hover:bg-orange-50"
        >
          رجوع
        </Link>
      </div>

      {last ? (
        <Card className="space-y-2">
          <SectionTitle title="Last result" />
          <p className="text-sm text-[rgb(var(--muted))]">
            {last.score}/{last.total} ({new Date(last.at).toLocaleString()})
          </p>
        </Card>
      ) : null}

      <Card>
        <form
          action={submitQuizFromFormAction.bind(null, course.id)}
          className="space-y-5"
        >
          {course.quiz.map((q, idx) => (
            <div key={q.id} className="space-y-2">
              <p className="font-medium">
                {idx + 1}. {q.question}
              </p>
              <div className="grid gap-2">
                {q.options.map((opt, i) => (
                  <label key={opt} className="flex items-center gap-2 rounded-xl border bg-white/30 px-3 py-2 text-sm dark:bg-slate-900/30">
                    <input type="radio" name={q.id} value={i} required />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}

          <button className="rounded-xl bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700">
            Submit
          </button>
        </form>
      </Card>
    </div>
  );
}

