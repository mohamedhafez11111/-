import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { LESSONS, UNITS, BANK_QUESTIONS } from "@/content";
import { ACTIVE_TERMS, lessonsOfTerm, questionsOfTerm, termOfLesson, termOfUnit, unitsOfTerm } from "@/content/terms";
import { BADGES, EMPTY_PROGRESS, completedLessons, curriculumProgress, type ProgressState } from "@/lib/progress";
import { validTerm } from "@/lib/term";
import { dailySet } from "@/lib/daily";

const TERM1 = ["1-1", "1-2", "1-3", "1-4", "1-5", "2-1", "2-2", "2-3", "3-1", "4-1", "4-2", "5-1", "5-2", "5-3", "6-1", "7-1", "7-2", "7-3", "8-1"];

/** تقدم محفوظ من النسخة السابقة: أكمل الطالب كل دروس الفصل الأول */
const saved: ProgressState = {
  ...EMPTY_PROGRESS,
  lessons: Object.fromEntries(TERM1.map((id) => [id, { opened: 1, sections: [], completed: 1 }])),
};

describe("terms", () => {
  it("semester 1 ids never change (saved progress and shared links depend on them)", () => {
    expect(lessonsOfTerm(1).map((l) => l.id)).toEqual(TERM1);
    expect(unitsOfTerm(1).map((u) => u.id)).toEqual(["u1", "u2", "u3", "u4", "u5", "u6", "u7", "u8"]);
  });
  it("every unit, lesson and question belongs to exactly one term", () => {
    expect(ACTIVE_TERMS.flatMap(unitsOfTerm).length).toBe(UNITS.length);
    expect(ACTIVE_TERMS.flatMap(lessonsOfTerm).length).toBe(LESSONS.length);
    expect(ACTIVE_TERMS.flatMap((t) => questionsOfTerm(BANK_QUESTIONS, t)).length).toBe(BANK_QUESTIONS.length);
    expect(termOfLesson("missing")).toBeUndefined();
    expect(termOfUnit("missing")).toBeUndefined();
  });
  it("a finished semester 1 stays at 100% and keeps its badge", () => {
    expect(curriculumProgress(saved, 1)).toBe(1);
    expect(completedLessons(saved, 1)).toBe(19);
    expect(BADGES.find((b) => b.id === "all-lessons")!.test(saved)).toBe(true);
    expect(curriculumProgress(saved, 2)).toBe(0);
  });
  it("falls back to a published term when the saved choice is not available", () => {
    expect(validTerm(1)).toBe(1);
    expect(validTerm(7)).toBe(1);
    expect(validTerm(null)).toBe(1);
  });
  it("daily challenge always has 5 different questions, even with few lessons", () => {
    for (let d = 1; d <= 28; d++) {
      const date = `2027-02-${String(d).padStart(2, "0")}`;
      const full = dailySet(1, date);
      expect(new Set(full.map((q) => q.lessonId)).size).toBe(5);
      const two = dailySet(1, date, BANK_QUESTIONS.filter((q) => ["4-1", "4-2"].includes(q.lessonId)));
      expect(new Set(two.map((q) => q.id)).size).toBe(5);
      expect(new Set(two.map((q) => q.lessonId)).size).toBe(2);
    }
  });
  it("the service worker precaches every lesson for offline use", () => {
    const sw = readFileSync("public/sw.js", "utf8");
    for (const l of LESSONS) expect(sw).toContain(`"/lessons/${l.id}"`);
  });
});
