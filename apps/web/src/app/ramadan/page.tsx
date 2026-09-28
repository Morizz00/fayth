"use client";

import { useEffect, useMemo, useState } from "react";
import { CountUp } from "@/components/motion/CountUp";
import { Button } from "@/components/ui/Button";
import { Notice } from "@/components/ui/Notice";
import { Page } from "@/components/ui/Page";
import { PageHero } from "@/components/ui/PageHero";
import { Progress } from "@/components/ui/Progress";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { formatClock, formatCountdown } from "@/lib/dates";
import { daysUntilHijri, hijriParts } from "@/lib/hijri";
import { computePrayerTimes, METHODS, type MadhabKey, type MethodKey } from "@/lib/prayer";
import { STORAGE_KEYS, readStorage } from "@/lib/storage";
import { useGeolocation } from "@/lib/useGeolocation";
import { useStoredJson } from "@/lib/useStoredJson";

const MUSHAF_PAGES = 604;

function Stat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="surface p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-gold">{label}</p>
      <p className="mt-2 font-display text-4xl leading-none">{value}</p>
      {sub && <p className="mt-2 text-xs tabular-nums text-muted">{sub}</p>}
    </div>
  );
}

export default function RamadanPage() {
  const [now, setNow] = useState<Date | null>(null);
  const { coords, status } = useGeolocation();

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const hijri = useMemo(() => (now ? hijriParts(now) : null), [now]);
  const inRamadan = hijri?.month === 9;
  // After Ramadan has passed, trackers roll over to next year's.
  const ramadanYear = hijri ? (hijri.month > 9 ? hijri.year + 1 : hijri.year) : 0;
  const daysToGo = useMemo(
    () => (now && hijri && !inRamadan ? daysUntilHijri(9, 1, now) : null),
    // Recompute only when the calendar day changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [hijri?.day, hijri?.month, inRamadan],
  );

  const [fasts, setFasts] = useStoredJson<number[]>(`huda.ramadan.${ramadanYear}.fasts`, []);
  const [pages, setPages] = useStoredJson<number>(`huda.ramadan.${ramadanYear}.pages`, 0);

  const times = useMemo(() => {
    if (!coords || !now) return null;
    const stored = readStorage(STORAGE_KEYS.method, "MuslimWorldLeague");
    const method = (stored in METHODS ? stored : "MuslimWorldLeague") as MethodKey;
    const madhab = (readStorage(STORAGE_KEYS.madhab, "shafi") || "shafi") as MadhabKey;
    const { prayerTimes } = computePrayerTimes(coords, now, method, madhab);
    return { suhoorEnds: prayerTimes.fajr, iftar: prayerTimes.maghrib };
  }, [coords, now]);

  const nextEvent = useMemo(() => {
    if (!times || !now) return null;
    const upcoming = [
      { label: "Suhoor ends", at: times.suhoorEnds },
      { label: "Iftar", at: times.iftar },
    ].find((e) => e.at.getTime() > now.getTime());
    return upcoming ? { ...upcoming, remaining: upcoming.at.getTime() - now.getTime() } : null;
  }, [times, now]);

  const day = hijri?.day ?? 0;
  const daysLeft = inRamadan ? Math.max(1, 30 - day + 1) : 30;
  const perDay = Math.max(0, Math.ceil((MUSHAF_PAGES - pages) / daysLeft));

  function toggleFast(d: number) {
    setFasts((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]));
  }

  return (
    <Page>
      <PageHero
        kicker="Ramadan"
        title={inRamadan ? `Ramadan · Day ${day}` : "Ramadan"}
        body={
          inRamadan
            ? "Fasts, khatm, and the hours that matter — kept privately on this device."
            : "Prepare early: set your location, plan your khatm, and start your fasting log."
        }
      />

      {!inRamadan && daysToGo !== null && (
        <div className="surface flex items-center justify-between gap-4 p-5">
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Ramadan begins in</p>
          <div className="text-right">
            <CountUp value={daysToGo} className="text-gold-gradient font-display text-5xl leading-none" />
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">
              {daysToGo === 1 ? "day" : "days"}
            </p>
          </div>
        </div>
      )}

      <section className="flex flex-col gap-3">
        <SectionHeader title="Suhoor & iftar" subtitle="From your prayer times" />
        {times ? (
          <>
            <div className="grid grid-cols-2 gap-3">
              <Stat label="Suhoor ends" value={formatClock(times.suhoorEnds)} sub="Fajr" />
              <Stat label="Iftar" value={formatClock(times.iftar)} sub="Maghrib" />
            </div>
            {nextEvent && (
              <p className="text-center text-sm text-muted">
                {nextEvent.label} in{" "}
                <span className="font-mono tabular-nums text-gold">
                  {formatCountdown(nextEvent.remaining)}
                </span>
              </p>
            )}
          </>
        ) : status === "locating" ? (
          <p className="text-sm text-muted">Finding your location…</p>
        ) : (
          <Notice title="Location needed">
            <p>Times are calculated on your device. Set your location on the prayer page.</p>
            <div className="mt-3">
              <Button href="/prayer" variant="secondary">
                Open prayer times
              </Button>
            </div>
          </Notice>
        )}
      </section>

      <section className="flex flex-col gap-3">
        <SectionHeader title="Fasting log" subtitle="Tap a day you fasted" />
        <div className="surface p-4">
          <div className="flex items-baseline justify-between">
            <p className="font-display text-4xl leading-none">
              <CountUp value={fasts.length} />
              <span className="text-xl text-muted"> / 30</span>
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">days fasted</p>
          </div>
          <Progress value={fasts.length / 30} className="mt-3" />
          <div className="mt-4 grid grid-cols-6 gap-2">
            {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => {
              const on = fasts.includes(d);
              const today = inRamadan && d === day;
              return (
                <button
                  key={d}
                  type="button"
                  aria-pressed={on}
                  aria-label={`Day ${d}${on ? ", fasted" : ""}`}
                  onClick={() => toggleFast(d)}
                  className={`focus-ring aspect-square rounded-xl border text-sm tabular-nums transition-all duration-300 ${
                    on
                      ? "border-transparent bg-linear-to-br from-aurora-a to-gold text-accent-fg"
                      : "border-stroke text-muted hover:border-gold/50 hover:text-foreground"
                  } ${today ? "ring-2 ring-gold/70 ring-offset-2 ring-offset-background" : ""}`}
                >
                  {d}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <SectionHeader title="Khatm" subtitle={`${MUSHAF_PAGES} pages in the Madani mushaf`} />
        <div className="surface p-4">
          <div className="flex items-baseline justify-between">
            <p className="font-display text-4xl leading-none">
              <CountUp value={pages} />
              <span className="text-xl text-muted"> pages</span>
            </p>
            <p className="text-xs tabular-nums text-muted">
              {Math.round((pages / MUSHAF_PAGES) * 100)}%
            </p>
          </div>
          <Progress value={pages / MUSHAF_PAGES} className="mt-3" />
          <p className="mt-3 text-sm text-muted">
            {pages >= MUSHAF_PAGES
              ? "Khatm complete."
              : inRamadan
                ? `About ${perDay} pages a day finishes with ${daysLeft} ${daysLeft === 1 ? "day" : "days"} left.`
                : "About 20 pages a day completes one khatm across 30 days."}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[1, 5, 20].map((n) => (
              <Button
                key={n}
                variant="secondary"
                onClick={() => setPages((p) => Math.min(MUSHAF_PAGES, p + n))}
              >
                +{n}
              </Button>
            ))}
            <Button variant="ghost" onClick={() => setPages((p) => Math.max(0, p - 1))}>
              −1
            </Button>
          </div>
        </div>
      </section>

      <Notice title="Dates follow the moon">
        The start of Ramadan depends on local moon sighting, so it can differ from this calendar by
        a day. Follow your community’s announcement.
      </Notice>
    </Page>
  );
}
