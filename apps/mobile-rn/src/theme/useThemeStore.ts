import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { DEFAULT_ERA, kiswahPalettes, KiswahEra } from './palettes';

interface ThemeState {
  era: KiswahEra;
  setEra: (era: KiswahEra) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      era: DEFAULT_ERA,
      setEra: (era) => set({ era }),
    }),
    {
      name: 'huda.kiswahEra',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export function usePalette() {
  const era = useThemeStore((s) => s.era);
  return kiswahPalettes[era];
}
