/**
 * One color palette per Kiswah era, using the hex values from the historical
 * reference table (Prophet-era Yemeni Burud, Rashidun Al-Qubati white,
 * Zubayr red brocade, Fatimid gold, early-Abbasid green, modern black+gold).
 * Ported 1:1 from the Flutter app's `kKiswahPalettes` (lib/core/theme.dart).
 */
export type KiswahEra =
  | 'prophet'
  | 'rashidun'
  | 'zubayr'
  | 'fatimid'
  | 'abbasidEarly'
  | 'modern';

export interface HudaPalette {
  label: string;
  background: string;
  foreground: string;
  muted: string;
  card: string;
  stroke: string;
  accent: string;
  accentFg: string;
  gold: string;
  hero: string;
  heroDeep: string;
  heroFg: string;
  soft: string;
}

export const KISWAH_ERAS: KiswahEra[] = [
  'prophet',
  'rashidun',
  'zubayr',
  'fatimid',
  'abbasidEarly',
  'modern',
];

export const kiswahPalettes: Record<KiswahEra, HudaPalette> = {
  prophet: {
    label: 'Prophet — Yemeni Burud',
    background: '#F4ECE6',
    foreground: '#2B1414',
    muted: '#7A5B5B',
    card: '#FDFAF7',
    stroke: '#E3C9C9',
    accent: '#7A1C1C',
    accentFg: '#F4F0EA',
    gold: '#B08D57',
    hero: '#5A1414',
    heroDeep: '#2B0A0A',
    heroFg: '#F4F0EA',
    soft: '#EAD6D6',
  },
  rashidun: {
    label: 'Rashidun — Al-Qubati White',
    background: '#F2F1EC',
    foreground: '#1C1C1A',
    muted: '#6B6A63',
    card: '#FDFBF7',
    stroke: '#DAD7CC',
    accent: '#8A7B4F',
    accentFg: '#FDFBF7',
    gold: '#B08D57',
    hero: '#2E2C24',
    heroDeep: '#17160F',
    heroFg: '#FDFBF7',
    soft: '#E6E3D8',
  },
  zubayr: {
    label: 'Ibn al-Zubayr — Red Brocade',
    background: '#F3E6E9',
    foreground: '#240912',
    muted: '#7A4A54',
    card: '#FCF4F6',
    stroke: '#E0BFC8',
    accent: '#800020',
    accentFg: '#F7E8EC',
    gold: '#C9A54B',
    hero: '#4D0014',
    heroDeep: '#26000A',
    heroFg: '#F7E8EC',
    soft: '#EBD0D7',
  },
  fatimid: {
    label: 'Fatimid — Gold',
    background: '#F7EEDD',
    foreground: '#2B2011',
    muted: '#7A6A45',
    card: '#FDF8EC',
    stroke: '#E6D2A0',
    accent: '#B8860B',
    accentFg: '#2B2011',
    gold: '#E5A93B',
    hero: '#4A3615',
    heroDeep: '#241A09',
    heroFg: '#FDF2DA',
    soft: '#EFDFB5',
  },
  abbasidEarly: {
    label: 'Al-Nasir — Islamic Green',
    background: '#EAF0E8',
    foreground: '#0E1F10',
    muted: '#53674F',
    card: '#F7FAF5',
    stroke: '#CADECA',
    accent: '#004B23',
    accentFg: '#EAF5EA',
    gold: '#B08D57',
    hero: '#07300F',
    heroDeep: '#031708',
    heroFg: '#EAF5EA',
    soft: '#D5E6D2',
  },
  modern: {
    label: 'Today — Black & Gold',
    background: '#F1EEE8',
    foreground: '#14110E',
    muted: '#6B6459',
    card: '#FCFAF6',
    stroke: '#DCD3C0',
    accent: '#0B0B0B',
    accentFg: '#F1EEE8',
    gold: '#C9A54B',
    hero: '#0B0B0B',
    heroDeep: '#000000',
    heroFg: '#F1EEE8',
    soft: '#E6DEC9',
  },
};

export const DEFAULT_ERA: KiswahEra = 'modern';
