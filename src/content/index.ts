import type { Lang } from "../lib/progress";
import type { Course, Lecture } from "./types";
import { course1 as course1ru } from "./course1";
import { course1 as course1en } from "./course1/en";
import { course2 as course2ru } from "./course2";
import { course2 as course2en } from "./course2/en";

export const coursesByLang: Record<Lang, Course[]> = {
  ru: [course1ru, course2ru],
  en: [course1en, course2en],
};

export function getCourses(lang: Lang): Course[] {
  return coursesByLang[lang];
}

export function findCourse(lang: Lang, id: number): Course | undefined {
  return getCourses(lang).find((c) => c.id === id);
}

export function findLecture(lang: Lang, courseId: number, lectureNumber: number): Lecture | undefined {
  return findCourse(lang, courseId)?.lectures.find((l) => l.number === lectureNumber);
}

export function allLectures(lang: Lang): Lecture[] {
  return getCourses(lang).flatMap((c) => c.lectures);
}
