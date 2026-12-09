import raw from "./eios.json";
import type { EiosBank, EiosTest } from "./types";

const bank = raw as unknown as EiosBank;

/** Все импортированные тесты EIOS. */
export const eiosTests: EiosTest[] = bank.tests;

export function findEiosTest(id: string): EiosTest | undefined {
  return eiosTests.find((test) => test.id === id);
}

export function eiosTestForLecture(course: number, lecture: number): EiosTest | undefined {
  return eiosTests.find((test) => test.lecture.course === course && test.lecture.number === lecture);
}

export const eiosQuestionCount = eiosTests.reduce((acc, test) => acc + test.questions.length, 0);
