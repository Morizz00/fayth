import { getString, prayerLogKey } from '../../storage/hudaStorage';

/** Consecutive days (ending today) with at least one prayer logged —
 * reuses the same `prayerLogKey` data the namaz checklist already writes. */
export async function currentStreak(maxDays = 60): Promise<number> {
  let streak = 0;
  for (let i = 0; i < maxDays; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const raw = await getString(prayerLogKey(date));
    if (!raw) break;
    streak += 1;
  }
  return streak;
}
