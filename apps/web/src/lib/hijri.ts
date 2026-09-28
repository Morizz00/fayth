// Uses the same Intl calendar as the rest of the app, so dates stay consistent.
// Actual observance can differ by a day depending on local moon sighting.
const FORMAT = new Intl.DateTimeFormat("en-u-ca-islamic", {
  day: "numeric",
  month: "numeric",
  year: "numeric",
});

export type HijriParts = { day: number; month: number; year: number };

export function hijriParts(date: Date): HijriParts {
  const parts = FORMAT.formatToParts(date);
  const num = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return { day: num("day"), month: num("month"), year: num("year") };
}

/** Days from `from` until the next occurrence of a Hijri month/day (0 = today). */
export function daysUntilHijri(month: number, day: number, from = new Date()): number | null {
  for (let i = 0; i < 400; i++) {
    const probe = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i, 12);
    const h = hijriParts(probe);
    if (h.month === month && h.day === day) return i;
  }
  return null;
}

export const HIJRI_MONTHS = [
  "Muharram",
  "Safar",
  "Rabi al-Awwal",
  "Rabi al-Thani",
  "Jumada al-Awwal",
  "Jumada al-Thani",
  "Rajab",
  "Shaban",
  "Ramadan",
  "Shawwal",
  "Dhul Qadah",
  "Dhul Hijjah",
] as const;
