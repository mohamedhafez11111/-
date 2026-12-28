/** الفصول الدراسية: كل وحدة تنتمي إلى فصل، والدروس والأسئلة تتبع وحداتها. */
import type { Lesson, Question, Term, Unit } from "./types";
import { UNITS, LESSONS, LESSON_BY_ID, UNIT_BY_ID } from "./index";

const ORDINAL: Record<Term, string> = { 1: "الأول", 2: "الثاني" };

/** «الفصل الأول» */
export const termShort = (t: Term) => `الفصل ${ORDINAL[t]}`;
/** «الفصل الدراسي الأول» */
export const termLabel = (t: Term) => `الفصل الدراسي ${ORDINAL[t]}`;

/** الفصول التي لها محتوى منشور فعلاً؛ لا يظهر للطالب فصل فارغ */
export const ACTIVE_TERMS: Term[] = ([1, 2] as const).filter((t) => UNITS.some((u) => u.term === t));

/** وصف الفصول المتاحة داخل الجمل: «الفصل الأول» أو «الفصل الأول والفصل الثاني» */
export const ACTIVE_TERMS_TEXT = ACTIVE_TERMS.map(termShort).join(" و");

export const unitsOfTerm = (t: Term): Unit[] => UNITS.filter((u) => u.term === t);
export const termOfUnit = (unitId: string): Term | undefined => UNITS.find((u) => u.id === unitId)?.term;
export const termOfLesson = (lessonId: string): Term | undefined => {
  const l = LESSON_BY_ID[lessonId];
  return l && UNIT_BY_ID[l.unitId].term;
};
export const lessonsOfTerm = (t: Term): Lesson[] => LESSONS.filter((l) => termOfLesson(l.id) === t);
export const questionsOfTerm = (qs: Question[], t: Term): Question[] => qs.filter((q) => termOfLesson(q.lessonId) === t);
