import { cn } from "@/lib/utils";

export type Step = { title: string; body: string };

/** Numbered steps: a large numeral over each step, in columns on desktop and rows on mobile. */
export function StepList({ steps, dark = false }: { steps: Step[]; dark?: boolean }) {
  return (
    <ol className={cn("grid gap-x-6 gap-y-8 lg:gap-y-12", steps.length === 5 ? "lg:grid-cols-5" : steps.length === 4 || steps.length > 6 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
      {steps.map((s, i) => (
        <li key={s.title} className={cn("grid grid-cols-[4rem_1fr] border-t pt-5 lg:block", dark ? "border-white/50" : "border-ink-900")}>
          <span aria-hidden="true" className={cn("font-heading text-[44px] font-bold leading-none tracking-[-0.04em] lg:text-[72px]", dark ? "text-white" : "text-blue-600")}>
            {i + 1}
          </span>
          <div className="lg:mt-6">
            <h3 className="font-heading text-[22px] font-bold leading-tight tracking-[-0.02em]">{s.title}</h3>
            <p className={cn("mt-2", dark ? "text-white/90" : "text-ink-500")}>{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
