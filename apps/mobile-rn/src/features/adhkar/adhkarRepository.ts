import afterPrayer from '../../../assets/azkar/after_prayer.json';
import masaa from '../../../assets/azkar/azkar-masaa.json';
import sabah from '../../../assets/azkar/azkar-sabah.json';
import food from '../../../assets/azkar/food.json';
import home from '../../../assets/azkar/home.json';
import mosque from '../../../assets/azkar/mosque.json';
import sleep from '../../../assets/azkar/sleep.json';
import travel from '../../../assets/azkar/travel.json';
import wudu from '../../../assets/azkar/wudu.json';

/** One zekr entry — source: Hisnul Muslim (a well-known, attributed, published book). */
export interface AzkarItem {
  id: string;
  zekr: string;
  repeat: number;
  bless: string;
}

export interface AzkarCollection {
  key: string;
  title: string;
  items: AzkarItem[];
}

/** The bundled azkar JSON files use two slightly different schemas
 * ({zekr, repeat, bless} vs {title, content, repeat}, some missing `id`) —
 * normalize everything to one shape at load time. */
function normalize(prefix: string, raw: unknown[]): AzkarItem[] {
  return raw.map((entry, i) => {
    const e = entry as Record<string, unknown>;
    return {
      id: typeof e.id === 'string' ? e.id : `${prefix}_${i + 1}`,
      zekr: (e.zekr as string) ?? (e.content as string) ?? '',
      repeat: typeof e.repeat === 'number' ? e.repeat : 1,
      bless: (e.bless as string) ?? (e.title as string) ?? '',
    };
  });
}

const raw: Record<string, AzkarItem[]> = {
  sabah: normalize('sabah', sabah as unknown[]),
  masaa: normalize('masaa', masaa as unknown[]),
  after_prayer: normalize('after_prayer', afterPrayer as unknown[]),
  home: normalize('home', home as unknown[]),
  food: normalize('food', food as unknown[]),
  sleep: normalize('sleep', sleep as unknown[]),
  travel: normalize('travel', travel as unknown[]),
  wudu: normalize('wudu', wudu as unknown[]),
  mosque: normalize('mosque', mosque as unknown[]),
};

const TITLES: Record<string, string> = {
  sabah: 'Morning Adhkar',
  masaa: 'Evening Adhkar',
  after_prayer: 'After Prayer',
  home: 'Home',
  food: 'Food',
  sleep: 'Sleep',
  travel: 'Travel',
  wudu: 'Wudu',
  mosque: 'Mosque',
};

export function getAzkarCollections(): AzkarCollection[] {
  return Object.entries(raw).map(([key, items]) => ({
    key,
    title: TITLES[key] ?? key,
    items,
  }));
}
