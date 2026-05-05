export type Role = "student" | "admin";

export type Lesson = {
  id: string;
  title: string;
  content: string;
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  lessons: Lesson[];
  quiz: QuizQuestion[];
};

