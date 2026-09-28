"use client";

import { useEffect, useState } from "react";
import { CountUp } from "@/components/motion/CountUp";
import { daysUntilHijri, HIJRI_MONTHS } from "@/lib/hijri";

export function HijriCountdown({ month, day, label }: { month: number; day: number; label: string }) {
  const [days, setDays] = useState<number | null | undefined>(undefined);

  useEffect(() => {
    setDays(daysUntilHijri(month, day));
  }, [month, day]);

  return (
    <div className="surface flex items-center justify-between gap-4 p-5">
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-gold">{label}</p>
        <p className="mt-1 text-sm text-muted">
          {day} {HIJRI_MONTHS[month - 1]}
        </p>
      </div>
      <div className="text-right">
        {days === undefined || days === null ? (
          <p className="font-display text-4xl text-muted">—</p>
        ) : days === 0 ? (
          <p className="text-gold-gradient font-display text-4xl">Today</p>
        ) : (
          <>
            <CountUp value={days} className="text-gold-gradient font-display text-5xl leading-none" />
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">
              {days === 1 ? "day away" : "days away"}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
