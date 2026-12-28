"use client";
/** الفصل الدراسي الذي يعرضه الطالب الآن — تفضيل محلي مستقل عن سجل التقدم */
import { useLocal, writeLS } from "./storage";
import { ACTIVE_TERMS } from "@/content/terms";
import type { Term } from "@/content/types";

const KEY = "term";

/** يتجاهل أي قيمة محفوظة لفصل غير منشور ويعود إلى أول فصل متاح */
export function validTerm(v: unknown): Term {
  return ACTIVE_TERMS.find((t) => t === v) ?? ACTIVE_TERMS[0];
}

export function selectTerm(t: Term | undefined) {
  if (t) writeLS(KEY, t);
}

export function useTerm(): [Term, (t: Term) => void] {
  const [t, set] = useLocal<Term>(KEY, ACTIVE_TERMS[0]);
  return [validTerm(t), set];
}
