import { CalculationMethod, Coordinates, Madhab, PrayerTimes, SunnahTimes } from 'adhan';

/**
 * JS port of the Flutter app's PrayerRepository (lib/features/prayer/prayer_repository.dart),
 * itself a port of apps/web/src/lib/prayer.ts — same method list, same
 * shafi/hanafi choice, same nextPrayer logic. `adhan` (npm) is the JS sibling
 * of the `adhan_dart` package used on Flutter — same underlying algorithm.
 */
export type CalculationMethodName =
  | 'muslimWorldLeague'
  | 'egyptian'
  | 'karachi'
  | 'ummAlQura'
  | 'dubai'
  | 'moonsightingCommittee'
  | 'northAmerica'
  | 'kuwait'
  | 'qatar'
  | 'singapore'
  | 'tehran'
  | 'turkiye'
  | 'other';

export type MadhabName = 'shafi' | 'hanafi';

export const PRAYER_METHOD_LABELS: Record<CalculationMethodName, string> = {
  muslimWorldLeague: 'Muslim World League',
  egyptian: 'Egyptian General Authority',
  karachi: 'University of Islamic Sciences, Karachi',
  ummAlQura: 'Umm Al-Qura University, Makkah',
  dubai: 'Dubai',
  moonsightingCommittee: 'Moonsighting Committee',
  northAmerica: 'ISNA (North America)',
  kuwait: 'Kuwait',
  qatar: 'Qatar',
  singapore: 'Singapore',
  tehran: 'Tehran',
  turkiye: 'Turkey',
  other: 'Other',
};

export const PRAYER_ROWS: Array<{ key: 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'maghrib' | 'isha'; label: string }> = [
  { key: 'fajr', label: 'Fajr' },
  { key: 'sunrise', label: 'Sunrise' },
  { key: 'dhuhr', label: 'Dhuhr' },
  { key: 'asr', label: 'Asr' },
  { key: 'maghrib', label: 'Maghrib' },
  { key: 'isha', label: 'Isha' },
];

function paramsFor(method: CalculationMethodName) {
  switch (method) {
    case 'egyptian':
      return CalculationMethod.Egyptian();
    case 'karachi':
      return CalculationMethod.Karachi();
    case 'ummAlQura':
      return CalculationMethod.UmmAlQura();
    case 'dubai':
      return CalculationMethod.Dubai();
    case 'moonsightingCommittee':
      return CalculationMethod.MoonsightingCommittee();
    case 'northAmerica':
      return CalculationMethod.NorthAmerica();
    case 'kuwait':
      return CalculationMethod.Kuwait();
    case 'qatar':
      return CalculationMethod.Qatar();
    case 'singapore':
      return CalculationMethod.Singapore();
    case 'tehran':
      return CalculationMethod.Tehran();
    case 'turkiye':
      return CalculationMethod.Turkey();
    case 'other':
      return CalculationMethod.Other();
    case 'muslimWorldLeague':
    default:
      return CalculationMethod.MuslimWorldLeague();
  }
}

export interface PrayerResult {
  times: PrayerTimes;
  sunnah: SunnahTimes;
}

export function computePrayerTimes(opts: {
  latitude: number;
  longitude: number;
  date: Date;
  method: CalculationMethodName;
  madhab: MadhabName;
}): PrayerResult {
  const coordinates = new Coordinates(opts.latitude, opts.longitude);
  const params = paramsFor(opts.method);
  params.madhab = opts.madhab === 'hanafi' ? Madhab.Hanafi : Madhab.Shafi;
  const times = new PrayerTimes(coordinates, opts.date, params);
  return { times, sunnah: new SunnahTimes(times) };
}

export function nextPrayerTime(times: PrayerTimes, now: Date): Date | null {
  const next = times.nextPrayer(now);
  if (next === 'none') return null;
  return times.timeForPrayer(next as any);
}

