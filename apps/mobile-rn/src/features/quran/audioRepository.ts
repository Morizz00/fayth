import { globalAyahNumber } from './quranRepository';

/**
 * Streaming recitation audio — no reciter audio is bundled (100s of MB per
 * reciter), so this is the one feature in the app that needs network access.
 * cdn.islamic.network is the CDN backing the alquran.cloud API ecosystem,
 * widely mirrored and publicly addressable by global ayah number (1–6236).
 * Mishary Rashid Alafasy, 128kbps, fixed for v1 — changing reciter later is
 * just changing RECITER below.
 */
const RECITER = 'ar.alafasy';
const BITRATE = 128;

export function ayahAudioUrl(surahNumber: number, ayahNumber: number): string {
  const global = globalAyahNumber(surahNumber, ayahNumber);
  return `https://cdn.islamic.network/quran/audio/${BITRATE}/${RECITER}/${global}.mp3`;
}
