"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { Role } from "./types";
import { addLesson, createCourse, deleteCourse, deleteLesson, getCourse, updateCourse, updateLesson } from "./store";
import { getCompleted, getQuizResults, setAuth, setCompleted, setQuizResults, clearAuth } from "./session";

function slugify(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export async function loginAction(formData: FormData) {
  const role = (formData.get("role") as Role) || "student";
  setAuth(role);
  redirect("/lms/dashboard");
}

export async function logoutAction() {
  clearAuth();
  redirect("/lms");
}

export async function toggleLessonCompleteAction(courseId: string, lessonId: string) {
  const completed = getCompleted();
  const set = new Set(completed[courseId] ?? []);
  if (set.has(lessonId)) set.delete(lessonId);
  else set.add(lessonId);
  completed[courseId] = Array.from(set);
  setCompleted(completed);
  revalidatePath(`/lms/courses/${courseId}`);
  revalidatePath(`/lms/courses/${courseId}/lessons/${lessonId}`);
  revalidatePath("/lms/dashboard");
}

export async function submitQuizAction(courseId: string, formData: FormData) {
  const total = Number(formData.get("_total") ?? 0);
  const correct = Number(formData.get("_correct") ?? 0);
  const results = getQuizResults();
  results[courseId] = { score: correct, total, at: new Date().toISOString() };
  setQuizResults(results);
  revalidatePath(`/lms/courses/${courseId}/quiz`);
  revalidatePath("/lms/dashboard");
}

export async function submitQuizFromFormAction(courseId: string, formData: FormData) {
  const course = await getCourse(courseId);
  if (!course) return;

  let correct = 0;
  for (const q of course.quiz) {
    const v = Number(formData.get(q.id));
    if (v === q.correctIndex) correct++;
  }

  const fd = new FormData();
  fd.set("_total", String(course.quiz.length));
  fd.set("_correct", String(correct));
  await submitQuizAction(courseId, fd);
}

export async function adminCreateCourseAction(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const level = (String(formData.get("level") ?? "Beginner") as any) as "Beginner" | "Intermediate" | "Advanced";
  if (!title || !description) return;
  const id = slugify(title) || `course-${Date.now()}`;
  await createCourse({ id, title, description, level, lessons: [], quiz: [] });
  revalidatePath("/lms/admin/courses");
  redirect("/lms/admin/courses");
}

export async function adminUpdateCourseAction(courseId: string, formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const level = (String(formData.get("level") ?? "Beginner") as any) as "Beginner" | "Intermediate" | "Advanced";
  await updateCourse(courseId, { title, description, level });
  revalidatePath("/lms/admin/courses");
  revalidatePath(`/lms/courses/${courseId}`);
  redirect("/lms/admin/courses");
}

export async function adminDeleteCourseAction(courseId: string) {
  await deleteCourse(courseId);
  revalidatePath("/lms/admin/courses");
}

export async function adminAddLessonAction(courseId: string, formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  if (!title || !content) return;
  const id = slugify(title) || `lesson-${Date.now()}`;
  await addLesson(courseId, { id, title, content });
  revalidatePath(`/lms/admin/courses/${courseId}/edit`);
  revalidatePath(`/lms/courses/${courseId}`);
  redirect(`/lms/admin/courses/${courseId}/edit`);
}

export async function adminUpdateLessonAction(courseId: string, lessonId: string, formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  await updateLesson(courseId, lessonId, { title, content });
  revalidatePath(`/lms/admin/courses/${courseId}/edit`);
  revalidatePath(`/lms/courses/${courseId}/lessons/${lessonId}`);
  redirect(`/lms/admin/courses/${courseId}/edit`);
}

export async function adminDeleteLessonAction(courseId: string, lessonId: string) {
  await deleteLesson(courseId, lessonId);
  revalidatePath(`/lms/admin/courses/${courseId}/edit`);
  revalidatePath(`/lms/courses/${courseId}`);
}

