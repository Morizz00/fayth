import { formatClock } from "@/lib/dates";
import { PRAYER_ROWS, type PrayerKey } from "@/lib/prayer";
import type { PrayerTimes, SunnahTimes } from "adhan";

export function PrayerList({
  prayerTimes,
  sunnahTimes,
  next,
}: {
  prayerTimes: PrayerTimes;
  sunnahTimes: SunnahTimes;
  next: PrayerKey | "none" | null;
}) {
  return (
    <div className="surface overflow-hidden">
      {PRAYER_ROWS.map(([key, label]) => {
        const isNext = next === key;
        return (
          <div
            key={key}
            className={`relative flex items-center justify-between px-5 py-4 transition-colors ${
              isNext ? "bg-gold/10" : "hover:bg-soft/50"
            } border-b border-stroke last:border-b-0`}
          >
            {isNext && (
              <span
                aria-hidden
                className="absolute inset-y-0 left-0 w-1 bg-linear-to-b from-aurora-a via-gold to-aurora-b"
              />
            )}
            <span className="flex items-center gap-3">
              <span className="font-display text-xl">{label}</span>
              {isNext && (
                <span className="chip">
                  <span className="animate-pulse-glow h-1.5 w-1.5 rounded-full bg-gold" />
                  Next
                </span>
              )}
            </span>
            <span
              className={`font-display text-2xl tabular-nums ${isNext ? "text-gold" : "text-foreground/80"}`}
            >
              {formatClock(prayerTimes[key])}
            </span>
          </div>
        );
      })}
      <div className="flex items-center justify-between border-t border-stroke px-5 py-3 text-sm text-muted">
        <span>Midnight</span>
        <span className="tabular-nums">{formatClock(sunnahTimes.middleOfTheNight)}</span>
      </div>
      <div className="flex items-center justify-between px-5 py-3 text-sm text-muted">
        <span>Last third of the night</span>
        <span className="tabular-nums">{formatClock(sunnahTimes.lastThirdOfTheNight)}</span>
      </div>
    </div>
  );
}
