"use client";

import { useRef } from "react";
import { IconCheck } from "@/components/ui/Icon";
import { Progress } from "@/components/ui/Progress";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useStoredJson } from "@/lib/useStoredJson";

export type Rite = { title: string; when?: string; body: string };

/** A private, on-device checklist. Nothing here is sent anywhere. */
export function RitesChecklist({ storageKey, steps }: { storageKey: string; steps: readonly Rite[] }) {
  const [done, setDone] = useStoredJson<number[]>(storageKey, []);
  const listRef = useRef<HTMLOListElement>(null);

  function toggle(i: number, el: HTMLElement) {
    setDone((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
    if (!prefersReducedMotion()) {
      gsap.fromTo(
        el.querySelector("[data-check]"),
        { scale: 0.6 },
        { scale: 1, duration: 0.5, ease: "back.out(2.4)" },
      );
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Progress value={steps.length ? done.length / steps.length : 0} label={`${done.length} of ${steps.length} complete`} />
      <ol ref={listRef} className="relative flex flex-col gap-3">
        <span
          aria-hidden
          className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-linear-to-b from-gold/50 via-gold/25 to-transparent"
        />
        {steps.map((step, i) => {
          const checked = done.includes(i);
          return (
            <li key={step.title}>
              <button
                type="button"
                aria-pressed={checked}
                onClick={(e) => toggle(i, e.currentTarget)}
                className="surface focus-ring relative flex w-full items-start gap-4 p-4 text-left transition-colors hover:border-gold/55"
              >
                <span
                  data-check
                  className={`z-10 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    checked
                      ? "border-transparent bg-linear-to-br from-aurora-a to-gold text-accent-fg"
                      : "border-gold/45 bg-card text-transparent"
                  }`}
                >
                  <IconCheck size={15} />
                </span>
                <span className="min-w-0 flex-1">
                  {step.when && <span className="chip mb-1.5">{step.when}</span>}
                  <span
                    className={`block font-display text-xl leading-tight ${checked ? "text-muted line-through decoration-gold/50" : ""}`}
                  >
                    {step.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{step.body}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
