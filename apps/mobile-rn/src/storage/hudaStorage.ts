import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Thin wrapper over AsyncStorage, mirrors apps/web/src/lib/storage.ts and the
 * old Flutter app's HudaStorage. Everything here stays on the device — there
 * is no backend sync.
 */
export const HudaStorageKeys = {
  method: 'huda.method',
  madhab: 'huda.madhab',
  lastSurah: 'huda.lastSurah',
  dhikrCount: 'huda.dhikrCount',
  dhikrTarget: 'huda.dhikrTarget',
  bookmarks: 'huda.bookmarks',
  lastRead: 'huda.lastRead',
  arabicFontSize: 'huda.arabicFontSize',
  readingMode: 'huda.readingMode',
} as const;

/** Per-day key for the namaz checklist, e.g. "huda.prayerLog.2026-10-05". */
export function prayerLogKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `huda.prayerLog.${y}-${m}-${d}`;
}

export async function getString(key: string): Promise<string | null> {
  return AsyncStorage.getItem(key);
}

export async function setString(key: string, value: string): Promise<void> {
  await AsyncStorage.setItem(key, value);
}

export async function getJSON<T>(key: string): Promise<T | null> {
  const raw = await AsyncStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function setJSON<T>(key: string, value: T): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}
