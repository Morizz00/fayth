"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";

/** Counts up on first view; later value changes tween from whatever is currently shown. */
export function CountUp({
  value,
  suffix = "",
  duration = 1.4,
  className = "",
}: {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const shown = useRef(0);
  const first = useRef(true);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (prefersReducedMotion()) {
        shown.current = value;
        el.textContent = `${value}${suffix}`;
        return;
      }
      const state = { v: first.current ? 0 : shown.current };
      el.textContent = `${Math.round(state.v)}${suffix}`;
      gsap.to(state, {
        v: value,
        duration: first.current ? duration : 0.6,
        ease: "power2.out",
        onUpdate: () => {
          shown.current = state.v;
          el.textContent = `${Math.round(state.v)}${suffix}`;
        },
        ...(first.current
          ? { scrollTrigger: { trigger: el, start: "top 96%", once: true } }
          : {}),
      });
      first.current = false;
    },
    { dependencies: [value, suffix], scope: ref },
  );

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {value}
      {suffix}
    </span>
  );
}
