/** أسئلة التحدي اليومي: المجموعة نفسها طوال اليوم لكل فصل */
import { BANK_QUESTIONS } from "@/content";
import { questionsOfTerm } from "@/content/terms";
import type { Question, Term } from "@/content/types";

function seeded(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; };
}

export function dailySet(term: Term, date: string, bank: Question[] = questionsOfTerm(BANK_QUESTIONS, term)): Question[] {
  const rnd = seeded("daily-" + date);
  const pool = bank.filter((q) => q.type === "mcq" || q.type === "numeric" || q.type === "tf");
  const lessonCount = new Set(pool.map((q) => q.lessonId)).size;
  const out: Question[] = [];
  const usedLessons = new Set<string>();
  for (let i = 0; out.length < 5 && i < 400 && pool.length; i++) {
    const q = pool[Math.floor(rnd() * pool.length)];
    // سؤال من كل درس أولاً؛ وإن كانت دروس الفصل أقل من خمسة نكمل بأسئلة أخرى منها
    if (out.includes(q) || (usedLessons.has(q.lessonId) && usedLessons.size < lessonCount)) continue;
    usedLessons.add(q.lessonId);
    out.push(q);
  }
  return out;
}
