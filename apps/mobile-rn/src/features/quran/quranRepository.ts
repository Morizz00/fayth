import arRaw from '../../../assets/quran/ar.json';
import enRaw from '../../../assets/quran/en.json';
import metaRaw from '../../../assets/quran/meta.json';

/**
 * Bundled Quran data (assets/quran/{ar,en,meta}.json). Source: Tanzil
 * Project Uthmani Hafs text + a public-domain English translation, served
 * via the Unlicense-covered fawazahmed0/quran-api mirror. Full 114 surahs /
 * 6236 ayahs, bundled for fully offline use. Ported from the Flutter app's
 * QuranRepository (lib/features/quran/quran_repository.dart).
 */
export interface SurahInfo {
  number: number;
  nameTransliteration: string;
  nameArabic: string;
  nameTranslation: string;
  revelationPlace: string;
  ayahCount: number;
}

export interface Ayah {
  surahNumber: number;
  ayahNumber: number;
  textArabic: string;
  textTranslation: string;
  juz: number;
  page: number;
  sajda: boolean;
}

interface VerseText {
  chapter: number;
  verse: number;
  text: string;
}

interface MetaVerse {
  verse: number;
  juz: number;
  page: number;
  sajda: boolean;
}

interface MetaChapter {
  chapter: number;
  name: string;
  englishname: string;
  arabicname: string;
  revelation: string;
  verses: MetaVerse[];
}

/** First (surah, ayah) at which a given juz/page/global-ayah-number begins. */
export interface IndexEntry {
  number: number;
  surahNumber: number;
  ayahNumber: number;
}

let surahs: SurahInfo[] | null = null;
const ayahsBySurah = new Map<number, Ayah[]>();
const globalAyahNumbers = new Map<string, number>();
let juzIndex: IndexEntry[] | null = null;
let pageIndex: IndexEntry[] | null = null;

function buildTextIndex(raw: { quran: VerseText[] }): Map<string, string> {
  const index = new Map<string, string>();
  for (const v of raw.quran) {
    index.set(`${v.chapter}_${v.verse}`, v.text);
  }
  return index;
}

function ensureLoaded() {
  if (surahs) return;

  const arText = buildTextIndex(arRaw as { quran: VerseText[] });
  const enText = buildTextIndex(enRaw as { quran: VerseText[] });
  const meta = metaRaw as { chapters: MetaChapter[] };

  const seenJuz = new Set<number>();
  const seenPage = new Set<number>();
  const juz: IndexEntry[] = [];
  const page: IndexEntry[] = [];
  let globalCounter = 0;

  surahs = meta.chapters.map((chapter) => {
    ayahsBySurah.set(
      chapter.chapter,
      chapter.verses.map((v) => {
        globalCounter += 1;
        globalAyahNumbers.set(`${chapter.chapter}_${v.verse}`, globalCounter);

        if (!seenJuz.has(v.juz)) {
          seenJuz.add(v.juz);
          juz.push({ number: v.juz, surahNumber: chapter.chapter, ayahNumber: v.verse });
        }
        if (!seenPage.has(v.page)) {
          seenPage.add(v.page);
          page.push({ number: v.page, surahNumber: chapter.chapter, ayahNumber: v.verse });
        }

        return {
          surahNumber: chapter.chapter,
          ayahNumber: v.verse,
          textArabic: arText.get(`${chapter.chapter}_${v.verse}`) ?? '',
          textTranslation: enText.get(`${chapter.chapter}_${v.verse}`) ?? '',
          juz: v.juz,
          page: v.page,
          sajda: v.sajda === true,
        };
      })
    );

    return {
      number: chapter.chapter,
      nameTransliteration: chapter.name,
      nameArabic: chapter.arabicname,
      nameTranslation: chapter.englishname,
      revelationPlace: chapter.revelation.toLowerCase(),
      ayahCount: chapter.verses.length,
    };
  });

  juzIndex = juz.sort((a, b) => a.number - b.number);
  pageIndex = page.sort((a, b) => a.number - b.number);
}

export function getSurahs(): SurahInfo[] {
  ensureLoaded();
  return surahs!;
}

export function getSurah(number: number): SurahInfo | undefined {
  ensureLoaded();
  return surahs!.find((s) => s.number === number);
}

export function getAyahs(surahNumber: number): Ayah[] {
  ensureLoaded();
  return ayahsBySurah.get(surahNumber) ?? [];
}

export function getJuzIndex(): IndexEntry[] {
  ensureLoaded();
  return juzIndex!;
}

export function getPageIndex(): IndexEntry[] {
  ensureLoaded();
  return pageIndex!;
}

/** 1–6236 index across the whole Quran — what Quran audio CDNs address
 * ayahs by, distinct from the per-surah `ayahNumber`. */
export function globalAyahNumber(surahNumber: number, ayahNumber: number): number {
  ensureLoaded();
  return globalAyahNumbers.get(`${surahNumber}_${ayahNumber}`) ?? 0;
}

export type SearchScope = 'both' | 'arabic' | 'translation';

export function searchAyahs(query: string, scope: SearchScope = 'both', limit = 30): Ayah[] {
  ensureLoaded();
  const q = query.trim();
  if (!q) return [];
  const qLower = q.toLowerCase();
  const results: Ayah[] = [];
  for (const list of ayahsBySurah.values()) {
    for (const a of list) {
      const matchesArabic = scope !== 'translation' && a.textArabic.includes(q);
      const matchesTranslation =
        scope !== 'arabic' && a.textTranslation.toLowerCase().includes(qLower);
      if (matchesArabic || matchesTranslation) {
        results.push(a);
        if (results.length >= limit) return results;
      }
    }
  }
  return results;
}
