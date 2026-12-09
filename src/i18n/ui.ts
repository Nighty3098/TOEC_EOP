import type { Lang } from "../lib/progress";
import { useProgress } from "../lib/progress";

/** Словарь интерфейса. Оригинал — русский, перевод — английский. */
const ru = {
  "app.title": "ТЭЦ · интерактивный тренажёр",
  "app.brand": "Теория электрических цепей",
  "app.brandMark": "ТЭЦ",
  "app.brandSub": "интерактивный тренажёр",
  "app.menu": "Меню",
  "app.theme": "Сменить тему",
  "app.language": "Язык интерфейса",
  "app.notFound": "Страница не найдена.",
  "app.toMain": "Вернуться на главную",
  "app.course": "{n} курс",
  "app.lecture": "лекция {n}",
  "app.quiz": "тест",
  "app.exam": "экзамен",
  "app.overview": "обзор",
  "app.trainer": "тренажёр задач",
  "app.formulas": "справочник формул",
  "app.glossary": "глоссарий",

  "nav.overview": "Обзор",
  "nav.trainer": "Тренажёр задач",
  "nav.formulas": "Справочник формул",
  "nav.glossary": "Глоссарий",
  "nav.courseLabel": "{n} курс · {read}/{total} лекций",
  "nav.exam": "Экзамен по курсу",
  "nav.footer": "{q} проверочных вопросов · {l} лекций",

  "dash.heroTitle": "Теория электрических цепей — от закона Ома до синтеза фильтров",
  "dash.heroText":
    "Интерактивный тренажёр по всем лекциям двух курсов: короткие объяснения, живые схемы, проверки после каждой темы и тесты с разбором ошибок.",
  "dash.chipCourse1": "1-й курс · 12 лекций",
  "dash.chipCourse2": "2-й курс · 9 лекций",
  "dash.chipQuestions": "{n} проверочных вопросов",
  "dash.chipPhysics": "физика проверена тестами",
  "dash.statRead": "лекций прочитано",
  "dash.statQuizzes": "тестов пройдено",
  "dash.statAvg": "средний результат",
  "dash.statQuestions": "вопросов всего",
  "dash.courses": "Курсы",
  "dash.quick": "Быстрый старт",
  "dash.trainerTitle": "Тренажёр задач",
  "dash.trainerText": "Случайные задачи по всем темам с проверкой ответа и подробным решением. Идеально перед контрольной.",
  "dash.formulasTitle": "Справочник формул",
  "dash.formulasText": "Все ключевые формулы двух курсов с пояснениями — можно быстро повторить перед экзаменом.",
  "dash.glossaryTitle": "Глоссарий",
  "dash.glossaryText": "Термины и обозначения ТЭЦ: от «ветви» и «контура» до «функции Берга» и «годографа».",

  "course.chip": "Курс {n}",
  "course.progress": "{read} из {total} лекций прочитано",
  "course.exam": "Экзамен по курсу",
  "course.minutes": "{n} мин",
  "course.quizScore": "тест {s}/{t}",
  "course.empty": "Материалы курса ещё не добавлены.",

  "lecture.kicker": "{course} · Лекция {n}",
  "lecture.minutes": "~{n} мин",
  "lecture.questions": "{n} вопросов в тесте",
  "lecture.read": "{pct}% прочитано",
  "lecture.toc": "Содержание лекции",
  "lecture.quizLink": "Тест по лекции",
  "lecture.goals": "После этой лекции ты сможешь",
  "lecture.summary": "Итоги лекции",
  "lecture.takeQuiz": "Пройти тест по лекции",
  "lecture.next": "Следующая лекция",

  "quiz.question": "Вопрос {n}",
  "quiz.correct": "Верно! ",
  "quiz.wrong": "Неверно. ",
  "quiz.next": "Следующий вопрос",
  "quiz.showResult": "Показать результат",
  "quiz.tryAgain": "Пройти ещё раз",
  "quiz.review": "Разбор ответов",
  "quiz.rightAnswer": "Правильно: ",
  "quiz.score": "{score} из {total} верно",
  "quiz.perfect": "Отлично! Тема освоена уверенно.",
  "quiz.good": "Хороший результат, но стоит перечитать отдельные разделы.",
  "quiz.bad": "Есть смысл вернуться к лекции и разобрать ошибки ниже.",
  "quiz.empty": "Вопросы для этого теста пока не добавлены.",
  "quiz.backToLecture": "К лекции",
  "quiz.backToCourse": "К курсу",

  "block.keyIdea": "Главная мысль",
  "block.warning": "Обрати внимание",
  "block.example": "Пример",
  "check.label": "Проверь себя",
  "check.hint": "Подсказка",
  "check.correct": "Верно! ",
  "check.wrong": "Не совсем. ",

  "formulas.chip": "Шпаргалка",
  "formulas.title": "Справочник формул",
  "formulas.text": "Все ключевые формулы двух курсов с названиями. Ищи по теме или названию величины.",
  "formulas.search": "Поиск: резонанс, добротность, Кирхгоф…",
  "formulas.empty": "Ничего не найдено.",

  "glossary.chip": "Словарь",
  "glossary.title": "Глоссарий",
  "glossary.text": "Термины, обозначения и понятия теории электрических цепей обоих курсов.",
  "glossary.search": "Поиск термина…",
  "glossary.empty": "Термин не найден.",

  "trainer.chip": "Практика",
  "trainer.title": "Тренажёр задач",
  "trainer.text":
    "Случайная задача по выбранной теме. Введи ответ, проверь себя и разбери решение. Все задачи генерируются по формулам, которые проверены юнит-тестами.",
  "trainer.allTopics": "Все темы",
  "trainer.streak": "серия: {n}",
  "trainer.solved": "решено: {n}",
  "trainer.answer": "Ответ…",
  "trainer.check": "Проверить",
  "trainer.solution": "Решение",
  "trainer.hideSolution": "Скрыть решение",
  "trainer.next": "Следующая",
  "trainer.correct": "Верно! Ответ: ",
  "trainer.wrong": "Пока не совпадает. Проверь единицы измерения и расчёт — или открой решение.",
  "trainer.solutionTitle": "РЕШЕНИЕ",
  "trainer.answerLabel": "Ответ:",

  "identity.title": "Представьтесь",
  "identity.text":
    "Имя и группа нужны преподавателю, чтобы видеть ваши результаты. Данные сохраняются на этом устройстве и прикрепляются к каждому сообщению с прогрессом.",
  "identity.name": "Имя и фамилия",
  "identity.group": "Группа",
  "identity.namePlaceholder": "Например, Иван Петров",
  "identity.groupPlaceholder": "Например, ИКСС-21",
  "identity.submit": "Начать обучение",
  "identity.error": "Заполните имя и группу (минимум 2 символа).",
  "identity.locked": "Имя и группу нельзя изменить через интерфейс.",
} as const;

type Key = keyof typeof ru;
export type UIKey = Key;

const en: Record<Key, string> = {
  "app.title": "Circuit Theory · interactive trainer",
  "app.brand": "Circuit Theory",
  "app.brandMark": "CT",
  "app.brandSub": "interactive trainer",
  "app.menu": "Menu",
  "app.theme": "Toggle theme",
  "app.language": "Interface language",
  "app.notFound": "Page not found.",
  "app.toMain": "Back to home",
  "app.course": "Year {n}",
  "app.lecture": "lecture {n}",
  "app.quiz": "quiz",
  "app.exam": "exam",
  "app.overview": "overview",
  "app.trainer": "problem trainer",
  "app.formulas": "formula reference",
  "app.glossary": "glossary",

  "nav.overview": "Overview",
  "nav.trainer": "Problem trainer",
  "nav.formulas": "Formula reference",
  "nav.glossary": "Glossary",
  "nav.courseLabel": "Year {n} · {read}/{total} lectures",
  "nav.exam": "Course exam",
  "nav.footer": "{q} check questions · {l} lectures",

  "dash.heroTitle": "Circuit Theory — from Ohm's law to filter synthesis",
  "dash.heroText":
    "An interactive trainer for every lecture of both years: concise explanations, live circuits, checks after each topic and quizzes with answer reviews.",
  "dash.chipCourse1": "Year 1 · 12 lectures",
  "dash.chipCourse2": "Year 2 · 9 lectures",
  "dash.chipQuestions": "{n} check questions",
  "dash.chipPhysics": "physics verified by tests",
  "dash.statRead": "lectures read",
  "dash.statQuizzes": "quizzes taken",
  "dash.statAvg": "average score",
  "dash.statQuestions": "questions total",
  "dash.courses": "Courses",
  "dash.quick": "Quick start",
  "dash.trainerTitle": "Problem trainer",
  "dash.trainerText": "Random problems on every topic with answer checking and worked solutions. Perfect before a test.",
  "dash.formulasTitle": "Formula reference",
  "dash.formulasText": "Every key formula from both years with explanations — a quick refresher before the exam.",
  "dash.glossaryTitle": "Glossary",
  "dash.glossaryText": "Circuit-theory terms and notation: from “branch” and “loop” to “Berg function” and “hodograph”.",

  "course.chip": "Year {n}",
  "course.progress": "{read} of {total} lectures read",
  "course.exam": "Course exam",
  "course.minutes": "{n} min",
  "course.quizScore": "quiz {s}/{t}",
  "course.empty": "Course materials have not been added yet.",

  "lecture.kicker": "{course} · Lecture {n}",
  "lecture.minutes": "~{n} min",
  "lecture.questions": "{n} quiz questions",
  "lecture.read": "{pct}% read",
  "lecture.toc": "Lecture contents",
  "lecture.quizLink": "Lecture quiz",
  "lecture.goals": "After this lecture you will be able to",
  "lecture.summary": "Lecture summary",
  "lecture.takeQuiz": "Take the lecture quiz",
  "lecture.next": "Next lecture",

  "quiz.question": "Question {n}",
  "quiz.correct": "Correct! ",
  "quiz.wrong": "Incorrect. ",
  "quiz.next": "Next question",
  "quiz.showResult": "Show result",
  "quiz.tryAgain": "Try again",
  "quiz.review": "Answer review",
  "quiz.rightAnswer": "Correct answer: ",
  "quiz.score": "{score} of {total} correct",
  "quiz.perfect": "Excellent! You have a solid grasp of this topic.",
  "quiz.good": "Good result, but a few sections are worth rereading.",
  "quiz.bad": "It makes sense to go back to the lecture and work through the mistakes below.",
  "quiz.empty": "No questions have been added to this quiz yet.",
  "quiz.backToLecture": "Back to lecture",
  "quiz.backToCourse": "Back to course",

  "block.keyIdea": "Key idea",
  "block.warning": "Note",
  "block.example": "Example",
  "check.label": "Check yourself",
  "check.hint": "Hint",
  "check.correct": "Correct! ",
  "check.wrong": "Not quite. ",

  "formulas.chip": "Cheat sheet",
  "formulas.title": "Formula reference",
  "formulas.text": "Every key formula from both years with its name. Search by topic or quantity.",
  "formulas.search": "Search: resonance, quality factor, Kirchhoff…",
  "formulas.empty": "Nothing found.",

  "glossary.chip": "Dictionary",
  "glossary.title": "Glossary",
  "glossary.text": "Terms, notation and concepts of circuit theory from both years.",
  "glossary.search": "Search a term…",
  "glossary.empty": "Term not found.",

  "trainer.chip": "Practice",
  "trainer.title": "Problem trainer",
  "trainer.text":
    "A random problem on the selected topic. Enter your answer, check it and study the solution. Every problem is generated from formulas verified by unit tests.",
  "trainer.allTopics": "All topics",
  "trainer.streak": "streak: {n}",
  "trainer.solved": "solved: {n}",
  "trainer.answer": "Answer…",
  "trainer.check": "Check",
  "trainer.solution": "Solution",
  "trainer.hideSolution": "Hide solution",
  "trainer.next": "Next",
  "trainer.correct": "Correct! Answer: ",
  "trainer.wrong": "Not matching yet. Check units and your calculation — or open the solution.",
  "trainer.solutionTitle": "SOLUTION",
  "trainer.answerLabel": "Answer:",

  "identity.title": "Introduce yourself",
  "identity.text":
    "Your name and group are needed by the teacher to see your results. They are stored on this device and attached to every progress report.",
  "identity.name": "Full name",
  "identity.group": "Group",
  "identity.namePlaceholder": "e.g. Ivan Petrov",
  "identity.groupPlaceholder": "e.g. IKSS-21",
  "identity.submit": "Start learning",
  "identity.error": "Fill in your name and group (at least 2 characters).",
  "identity.locked": "Name and group cannot be changed in the interface.",
};

const dict: Record<Lang, Record<Key, string>> = { ru, en };

export function translate(lang: Lang, key: Key, params?: Record<string, string | number>): string {
  let s = dict[lang][key] ?? key;
  if (params) {
    for (const [k, v] of Object.entries(params)) s = s.split(`{${k}}`).join(String(v));
  }
  return s;
}

export function useT() {
  const lang = useProgress((s) => s.lang);
  const t = (key: Key, params?: Record<string, string | number>) => translate(lang, key, params);
  return { lang, t };
}

/** Локальный двуязычный словарь для компонентов (симуляции и т.п.). */
export function localize<L extends Record<string, string>>(lang: Lang, texts: { ru: L; en: L }): L {
  return texts[lang];
}
