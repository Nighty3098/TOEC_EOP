import { useEffect, useState } from "react";

export type Route =
  | { name: "dashboard" }
  | { name: "course"; course: number }
  | { name: "lecture"; course: number; lecture: number; section?: string }
  | { name: "quiz"; course: number; lecture: number }
  | { name: "exam"; course: number }
  | { name: "trainer" }
  | { name: "formulas" }
  | { name: "glossary" }
  | { name: "eios" }
  | { name: "eiosQuiz"; test: string };

export function parseHash(hash: string): Route {
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (parts.length === 0) return { name: "dashboard" };
  switch (parts[0]) {
    case "course":
      return { name: "course", course: Number(parts[1] ?? 1) };
    case "lecture":
      return {
        name: "lecture",
        course: Number(parts[1] ?? 1),
        lecture: Number(parts[2] ?? 1),
        section: parts[3],
      };
    case "quiz":
      return { name: "quiz", course: Number(parts[1] ?? 1), lecture: Number(parts[2] ?? 1) };
    case "exam":
      return { name: "exam", course: Number(parts[1] ?? 1) };
    case "trainer":
      return { name: "trainer" };
    case "formulas":
      return { name: "formulas" };
    case "glossary":
      return { name: "glossary" };
    case "eios":
      return parts[1] ? { name: "eiosQuiz", test: parts[1] } : { name: "eios" };
    default:
      return { name: "dashboard" };
  }
}

export function navigate(path: string) {
  if (window.location.hash === path) return;
  window.location.hash = path;
  window.scrollTo({ top: 0 });
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

export const href = {
  course: (c: number) => `#/course/${c}`,
  lecture: (c: number, l: number, section?: string) =>
    `#/lecture/${c}/${l}${section ? `/${section}` : ""}`,
  quiz: (c: number, l: number) => `#/quiz/${c}/${l}`,
  exam: (c: number) => `#/exam/${c}`,
  trainer: "#/trainer",
  formulas: "#/formulas",
  glossary: "#/glossary",
  eios: "#/eios",
  eiosQuiz: (id: string) => `#/eios/${id}`,
  dashboard: "#/",
};
