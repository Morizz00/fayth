import { getJSON, getString, HudaStorageKeys, setJSON, setString } from '../../storage/hudaStorage';

export interface AyahRef {
  surah: number;
  ayah: number;
}

const DEFAULT_LAST_READ: AyahRef = { surah: 1, ayah: 1 };
export const DEFAULT_ARABIC_FONT_SIZE = 24;

export async function getLastRead(): Promise<AyahRef> {
  return (await getJSON<AyahRef>(HudaStorageKeys.lastRead)) ?? DEFAULT_LAST_READ;
}

export async function setLastRead(ref: AyahRef): Promise<void> {
  await setJSON(HudaStorageKeys.lastRead, ref);
}

export async function getBookmarks(): Promise<AyahRef[]> {
  return (await getJSON<AyahRef[]>(HudaStorageKeys.bookmarks)) ?? [];
}

export async function toggleBookmark(ref: AyahRef): Promise<AyahRef[]> {
  const current = await getBookmarks();
  const exists = current.some((b) => b.surah === ref.surah && b.ayah === ref.ayah);
  const next = exists
    ? current.filter((b) => !(b.surah === ref.surah && b.ayah === ref.ayah))
    : [...current, ref];
  await setJSON(HudaStorageKeys.bookmarks, next);
  return next;
}

export async function isBookmarked(ref: AyahRef): Promise<boolean> {
  const current = await getBookmarks();
  return current.some((b) => b.surah === ref.surah && b.ayah === ref.ayah);
}

export async function getArabicFontSize(): Promise<number> {
  const raw = await getString(HudaStorageKeys.arabicFontSize);
  return raw ? parseInt(raw, 10) || DEFAULT_ARABIC_FONT_SIZE : DEFAULT_ARABIC_FONT_SIZE;
}

export async function setArabicFontSize(size: number): Promise<void> {
  await setString(HudaStorageKeys.arabicFontSize, String(size));
}

export async function getReadingMode(): Promise<boolean> {
  return (await getString(HudaStorageKeys.readingMode)) === '1';
}

export async function setReadingMode(enabled: boolean): Promise<void> {
  await setString(HudaStorageKeys.readingMode, enabled ? '1' : '0');
}
