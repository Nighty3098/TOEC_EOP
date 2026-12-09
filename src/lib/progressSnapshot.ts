/**
 * Компактный снимок прогресса для телеметрии.
 *
 * Читает persisted-состояние zustand из localStorage, поэтому не зависит от
 * React-дерева и может вызываться в момент отправки батча событий.
 */

import { getCourses } from "../content";

const PROGRESS_KEY = "toec-progress-v1";

export interface ProgressSnapshot {
  sectionsRead: number;
  sectionsTotal: number;
  sectionsPercent: number;
  lecturesRead: number;
  lecturesTotal: number;
  quizzes: number;
  exams: number;
  checks: number;
  avgPercent: number | null;
  lastVisited: string | null;
}

interface StoredProgress {
  sections?: Record<string, unknown>;
  quiz?: Record<string, unknown>;
  checks?: Record<string, unknown>;
  lastVisited?: unknown;
}

function readStoredState(): StoredProgress {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as { state?: StoredProgress } | null;
    return parsed && typeof parsed === "object" && parsed.state ? parsed.state : {};
  } catch {
    return {};
  }
}

export function getProgressSnapshot(): ProgressSnapshot {
  const state = readStoredState();
  const courses = getCourses("ru");

  let sectionsTotal = 0;
  let lecturesTotal = 0;
  let lecturesRead = 0;
  const done = state.sections && typeof state.sections === "object" ? state.sections : {};

  for (const lecture of courses.flatMap((course) => course.lectures)) {
    lecturesTotal += 1;
    const total = lecture.sections.length;
    sectionsTotal += total;
    const read = Array.isArray(done[lecture.id]) ? (done[lecture.id] as unknown[]).length : 0;
    if (total > 0 && read >= total) lecturesRead += 1;
  }

  let sectionsRead = 0;
  for (const value of Object.values(done)) {
    if (Array.isArray(value)) sectionsRead += value.length;
  }

  let quizzes = 0;
  let exams = 0;
  let percentSum = 0;
  let percentCount = 0;
  const quiz = state.quiz && typeof state.quiz === "object" ? state.quiz : {};
  for (const [id, value] of Object.entries(quiz)) {
    const attempt = value as { score?: unknown; total?: unknown } | null;
    if (!attempt || typeof attempt.score !== "number" || typeof attempt.total !== "number" || attempt.total <= 0) {
      continue;
    }
    if (id.endsWith("-exam")) exams += 1;
    else quizzes += 1;
    percentSum += attempt.score / attempt.total;
    percentCount += 1;
  }

  const checks = state.checks && typeof state.checks === "object" ? Object.keys(state.checks).length : 0;
  const sectionsPercent = sectionsTotal > 0 ? Math.round((sectionsRead / sectionsTotal) * 100) : 0;

  return {
    sectionsRead,
    sectionsTotal,
    sectionsPercent,
    lecturesRead,
    lecturesTotal,
    quizzes,
    exams,
    checks,
    avgPercent: percentCount > 0 ? Math.round((percentSum / percentCount) * 100) : null,
    lastVisited: typeof state.lastVisited === "string" ? state.lastVisited : null,
  };
}
