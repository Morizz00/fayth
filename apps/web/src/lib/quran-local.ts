import type { Ayah, AyahDetail, Surah, SurahDetail } from "./api";

type AyahRow = { arabic: string; transliteration: string; translation: string };

type SurahSeed = Omit<Surah, "ayah_count"> & { ayahs: AyahRow[] };

// A small, hand-picked set of the shortest and most widely known surahs so the
// reader has more than one page to browse before a full corpus is imported.
// Text and translations below are standard and unattributed; replace via the
// Content Pipeline (PLAN.md #40) before this is treated as canonical.
const SURAHS: SurahSeed[] = [
  {
    id: 1,
    name_arabic: "الفاتحة",
    name_transliteration: "Al-Fatiha",
    name_translation: "The Opening",
    revelation_place: "meccan",
    order_in_revelation: 5,
    ayahs: [
      {
        arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
        transliteration: "Bismillahi r-rahmani r-rahim",
        translation: "In the name of Allah, the Most Gracious, the Most Merciful.",
      },
      {
        arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
        transliteration: "Alhamdu lillahi rabbi l-alamin",
        translation: "All praise is due to Allah, Lord of all the worlds.",
      },
      {
        arabic: "الرَّحْمَٰنِ الرَّحِيمِ",
        transliteration: "Ar-rahmani r-rahim",
        translation: "The Most Gracious, the Most Merciful.",
      },
      {
        arabic: "مَالِكِ يَوْمِ الدِّينِ",
        transliteration: "Maliki yawmi d-din",
        translation: "Master of the Day of Judgment.",
      },
      {
        arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
        transliteration: "Iyyaka na'budu wa iyyaka nasta'in",
        translation: "You alone we worship, and You alone we ask for help.",
      },
      {
        arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
        transliteration: "Ihdina s-sirata l-mustaqim",
        translation: "Guide us to the straight path.",
      },
      {
        arabic:
          "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
        transliteration: "Sirata alladhina an'amta alayhim ghayril maghdubi alayhim wa la d-dallin",
        translation:
          "The path of those You have blessed, not of those who have earned Your anger, nor of those who have gone astray.",
      },
    ],
  },
  {
    id: 108,
    name_arabic: "الكوثر",
    name_transliteration: "Al-Kawthar",
    name_translation: "Abundance",
    revelation_place: "meccan",
    order_in_revelation: 15,
    ayahs: [
      {
        arabic: "إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ",
        transliteration: "Inna a'taynaka l-kawthar",
        translation: "Indeed, We have granted you, [O Prophet], abundance.",
      },
      {
        arabic: "فَصَلِّ لِرَبِّكَ وَانْحَرْ",
        transliteration: "Fa-salli li-rabbika wa-nhar",
        translation: "So pray to your Lord and sacrifice [to Him alone].",
      },
      {
        arabic: "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ",
        transliteration: "Inna shani'aka huwa l-abtar",
        translation: "Indeed, your enemy is the one cut off.",
      },
    ],
  },
  {
    id: 112,
    name_arabic: "الإخلاص",
    name_transliteration: "Al-Ikhlas",
    name_translation: "Sincerity",
    revelation_place: "meccan",
    order_in_revelation: 22,
    ayahs: [
      {
        arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ",
        transliteration: "Qul huwa Allahu ahad",
        translation: "Say, \"He is Allah, [who is] One,",
      },
      {
        arabic: "اللَّهُ الصَّمَدُ",
        transliteration: "Allahu s-samad",
        translation: "Allah, the Eternal Refuge.",
      },
      {
        arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ",
        transliteration: "Lam yalid wa lam yulad",
        translation: "He neither begets nor is born,",
      },
      {
        arabic: "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
        transliteration: "Wa lam yakun lahu kufuwan ahad",
        translation: "Nor is there to Him any equivalent.\"",
      },
    ],
  },
  {
    id: 113,
    name_arabic: "الفلق",
    name_transliteration: "Al-Falaq",
    name_translation: "The Daybreak",
    revelation_place: "meccan",
    order_in_revelation: 20,
    ayahs: [
      {
        arabic: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ",
        transliteration: "Qul a'udhu bi-rabbi l-falaq",
        translation: "Say, \"I seek refuge in the Lord of daybreak,",
      },
      {
        arabic: "مِن شَرِّ مَا خَلَقَ",
        transliteration: "Min sharri ma khalaq",
        translation: "From the evil of that which He created,",
      },
      {
        arabic: "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ",
        transliteration: "Wa min sharri ghasiqin idha waqab",
        translation: "And from the evil of darkness when it settles,",
      },
      {
        arabic: "وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ",
        transliteration: "Wa min sharri n-naffathati fi l-'uqad",
        translation: "And from the evil of the blowers in knots,",
      },
      {
        arabic: "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ",
        transliteration: "Wa min sharri hasidin idha hasad",
        translation: "And from the evil of an envier when he envies.\"",
      },
    ],
  },
  {
    id: 114,
    name_arabic: "الناس",
    name_transliteration: "An-Nas",
    name_translation: "Mankind",
    revelation_place: "meccan",
    order_in_revelation: 21,
    ayahs: [
      {
        arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
        transliteration: "Qul a'udhu bi-rabbi n-nas",
        translation: "Say, \"I seek refuge in the Lord of mankind,",
      },
      {
        arabic: "مَلِكِ النَّاسِ",
        transliteration: "Maliki n-nas",
        translation: "The Sovereign of mankind,",
      },
      {
        arabic: "إِلَٰهِ النَّاسِ",
        transliteration: "Ilahi n-nas",
        translation: "The God of mankind,",
      },
      {
        arabic: "مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ",
        transliteration: "Min sharri l-waswasi l-khannas",
        translation: "From the evil of the retreating whisperer,",
      },
      {
        arabic: "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ",
        transliteration: "Alladhi yuwaswisu fi sudoori n-nas",
        translation: "Who whispers [evil] into the breasts of mankind,",
      },
      {
        arabic: "مِنَ الْجِنَّةِ وَالنَّاسِ",
        transliteration: "Mina l-jinnati wa n-nas",
        translation: "From among the jinn and mankind.\"",
      },
    ],
  },
];

export const LOCAL_SURAHS: Surah[] = SURAHS.map(({ ayahs, ...surah }) => ({
  ...surah,
  ayah_count: ayahs.length,
})).sort((a, b) => a.id - b.id);

// Global ayah ids are surah_id * 1000 + ayah_number so they stay stable and
// collision-free without a running counter across an eventually much larger set.
export const LOCAL_AYAHS: Ayah[] = SURAHS.flatMap((surah) =>
  surah.ayahs.map((row, i) => {
    const ayahNumber = i + 1;
    return {
      id: surah.id * 1000 + ayahNumber,
      surah_id: surah.id,
      ayah_number: ayahNumber,
      text_arabic: row.arabic,
      text_uthmani: null,
      text_transliteration: row.transliteration,
      juz: 1,
      hizb: 1,
      rub: 1,
      page: 1,
      sajdah: null,
    } satisfies Ayah;
  }),
);

const TRANSLATION_BY_AYAH_ID = new Map(
  SURAHS.flatMap((surah) =>
    surah.ayahs.map((row, i) => [surah.id * 1000 + (i + 1), row.translation] as const),
  ),
);

export function localSurahDetail(id: number): SurahDetail | null {
  const surah = LOCAL_SURAHS.find((s) => s.id === id);
  if (!surah) return null;
  return { ...surah, ayahs: LOCAL_AYAHS.filter((a) => a.surah_id === id) };
}

export function localAyahDetail(id: number): AyahDetail | null {
  const ayah = LOCAL_AYAHS.find((a) => a.id === id);
  const translation = TRANSLATION_BY_AYAH_ID.get(id);
  if (!ayah || translation === undefined) return null;
  return {
    ...ayah,
    translations: [
      {
        id: `local-en-${ayah.id}`,
        ayah_id: ayah.id,
        translation_id: "local-en",
        text: translation,
        language: "en",
        translation_name: "English",
        translator: null,
      },
    ],
  };
}

/** Deterministic pick from the whole bundled corpus, stable for a given day. */
export function localDailyAyah(day: number): Ayah {
  return LOCAL_AYAHS[day % LOCAL_AYAHS.length];
}

export function localSearchAyahs(query: string, limit = 20): Ayah[] {
  const trimmed = query.trim();
  const q = trimmed.toLowerCase();
  if (!q) return [];
  return LOCAL_AYAHS.filter((a) => {
    const tr = a.text_transliteration?.toLowerCase() ?? "";
    const en = TRANSLATION_BY_AYAH_ID.get(a.id)?.toLowerCase() ?? "";
    return a.text_arabic.includes(trimmed) || tr.includes(q) || en.includes(q);
  }).slice(0, limit);
}
