"use client";
import { ACTIVE_TERMS, termShort } from "@/content/terms";
import { useTerm } from "@/lib/term";

/** زر التبديل بين الفصلين؛ لا يظهر ما دام المنشور فصلاً واحداً */
export function TermSwitch({ className = "" }: { className?: string }) {
  const [term, setTerm] = useTerm();
  if (ACTIVE_TERMS.length < 2) return null;
  return (
    <div role="group" aria-label="الفصل الدراسي" className={`inline-flex gap-1 rounded-xl border line p-1 ${className}`}>
      {ACTIVE_TERMS.map((t) => (
        <button key={t} aria-pressed={term === t} onClick={() => setTerm(t)} className={`min-h-[36px] whitespace-nowrap rounded-lg px-3 text-sm font-semibold transition ${term === t ? "bg-brand-600 text-white" : "hover:bg-black/5 dark:hover:bg-white/10"}`}>{termShort(t)}</button>
      ))}
    </div>
  );
}
