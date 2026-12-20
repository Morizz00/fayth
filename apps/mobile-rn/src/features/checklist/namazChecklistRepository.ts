import { getString, prayerLogKey, setString } from '../../storage/hudaStorage';

/**
 * The five obligatory prayers, in order — deliberately just these five (not
 * sunnah/nafl). Ported from the Flutter app's namaz_checklist_repository.dart.
 */
export const NAMAZ_PRAYERS: Array<{ key: string; label: string }> = [
  { key: 'fajr', label: 'Fajr' },
  { key: 'dhuhr', label: 'Dhuhr' },
  { key: 'asr', label: 'Asr' },
  { key: 'maghrib', label: 'Maghrib' },
  { key: 'isha', label: 'Isha' },
];

/** Per-day prayer completion, stored as a comma-joined set of prayer keys.
 * Nothing here is synced — on-device-only, same as the rest of the app. */
export async function forDate(date: Date): Promise<Set<string>> {
  const raw = (await getString(prayerLogKey(date))) ?? '';
  return raw ? new Set(raw.split(',')) : new Set();
}

export async function saveForDate(date: Date, done: Set<string>): Promise<void> {
  await setString(prayerLogKey(date), Array.from(done).join(','));
}

/** Completion fraction (0..1) for each of the last `days` calendar days,
 * most recent last — used for the weekly summary strip. */
export async function recentCompletion(days = 7): Promise<number[]> {
  const now = new Date();
  const out: number[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const raw = (await getString(prayerLogKey(date))) ?? '';
    const count = raw ? raw.split(',').length : 0;
    out.push(count / NAMAZ_PRAYERS.length);
  }
  return out;
}
