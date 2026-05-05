import { cookies } from "next/headers";
import type { Role } from "./types";

const AUTH_COOKIE = "lms_auth";
const ROLE_COOKIE = "lms_role";
const COMPLETED_COOKIE = "lms_completed";
const QUIZ_COOKIE = "lms_quiz";

export function isAuthed() {
  return cookies().get(AUTH_COOKIE)?.value === "1";
}

export function getRole(): Role {
  return (cookies().get(ROLE_COOKIE)?.value as Role) || "student";
}

export function requireAuth() {
  if (!isAuthed()) return null;
  return { role: getRole() };
}

export function setAuth(role: Role) {
  const jar = cookies();
  jar.set(AUTH_COOKIE, "1", { httpOnly: true, sameSite: "lax", path: "/" });
  jar.set(ROLE_COOKIE, role, { httpOnly: true, sameSite: "lax", path: "/" });
}

export function clearAuth() {
  const jar = cookies();
  jar.set(AUTH_COOKIE, "0", { httpOnly: true, sameSite: "lax", path: "/" });
  jar.set(ROLE_COOKIE, "student", { httpOnly: true, sameSite: "lax", path: "/" });
}

type CompletedShape = Record<string, string[]>; // courseId -> lessonIds

export function getCompleted(): CompletedShape {
  const raw = cookies().get(COMPLETED_COOKIE)?.value;
  if (!raw) return {};
  try {
    return JSON.parse(decodeURIComponent(raw)) as CompletedShape;
  } catch {
    return {};
  }
}

export function setCompleted(value: CompletedShape) {
  cookies().set(COMPLETED_COOKIE, encodeURIComponent(JSON.stringify(value)), {
    httpOnly: true,
    sameSite: "lax",
    path: "/"
  });
}

type QuizShape = Record<string, { score: number; total: number; at: string }>;

export function getQuizResults(): QuizShape {
  const raw = cookies().get(QUIZ_COOKIE)?.value;
  if (!raw) return {};
  try {
    return JSON.parse(decodeURIComponent(raw)) as QuizShape;
  } catch {
    return {};
  }
}

export function setQuizResults(value: QuizShape) {
  cookies().set(QUIZ_COOKIE, encodeURIComponent(JSON.stringify(value)), {
    httpOnly: true,
    sameSite: "lax",
    path: "/"
  });
}

