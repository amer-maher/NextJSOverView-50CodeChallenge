import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import type { Course, Lesson } from "./types";

type DbShape = {
  courses: Course[];
};

const DB_PATH = path.join(process.cwd(), "data", "lms.json");

async function readDb(): Promise<DbShape> {
  const raw = await readFile(DB_PATH, "utf8");
  return JSON.parse(raw) as DbShape;
}

async function writeDb(db: DbShape) {
  await writeFile(DB_PATH, JSON.stringify(db, null, 2) + "\n", "utf8");
}

export async function listCourses() {
  const db = await readDb();
  return db.courses;
}

export async function getCourse(courseId: string) {
  const db = await readDb();
  return db.courses.find((c) => c.id === courseId) ?? null;
}

export async function createCourse(course: Course) {
  const db = await readDb();
  db.courses.unshift(course);
  await writeDb(db);
  return course;
}

export async function updateCourse(courseId: string, patch: Partial<Omit<Course, "id">>) {
  const db = await readDb();
  const idx = db.courses.findIndex((c) => c.id === courseId);
  if (idx === -1) return null;
  const updated: Course = { ...db.courses[idx], ...patch, id: courseId };
  db.courses[idx] = updated;
  await writeDb(db);
  return updated;
}

export async function deleteCourse(courseId: string) {
  const db = await readDb();
  const before = db.courses.length;
  db.courses = db.courses.filter((c) => c.id !== courseId);
  await writeDb(db);
  return db.courses.length !== before;
}

export async function addLesson(courseId: string, lesson: Lesson) {
  const db = await readDb();
  const course = db.courses.find((c) => c.id === courseId);
  if (!course) return null;
  course.lessons.push(lesson);
  await writeDb(db);
  return lesson;
}

export async function updateLesson(courseId: string, lessonId: string, patch: Partial<Omit<Lesson, "id">>) {
  const db = await readDb();
  const course = db.courses.find((c) => c.id === courseId);
  if (!course) return null;
  const idx = course.lessons.findIndex((l) => l.id === lessonId);
  if (idx === -1) return null;
  const updated: Lesson = { ...course.lessons[idx], ...patch, id: lessonId };
  course.lessons[idx] = updated;
  await writeDb(db);
  return updated;
}

export async function deleteLesson(courseId: string, lessonId: string) {
  const db = await readDb();
  const course = db.courses.find((c) => c.id === courseId);
  if (!course) return false;
  const before = course.lessons.length;
  course.lessons = course.lessons.filter((l) => l.id !== lessonId);
  await writeDb(db);
  return course.lessons.length !== before;
}

