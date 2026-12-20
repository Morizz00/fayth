import { useFonts as useOutfit, Outfit_400Regular, Outfit_600SemiBold } from '@expo-google-fonts/outfit';
import {
  useFonts as useCormorant,
  CormorantGaramond_600SemiBold,
} from '@expo-google-fonts/cormorant-garamond';
import { useFonts as useAmiri, Amiri_400Regular } from '@expo-google-fonts/amiri';

/** Display font for headings — mirrors the Flutter app's Cormorant Garamond. */
export const FONT_DISPLAY = 'CormorantGaramond_600SemiBold';
/** Arabic text — mirrors the Flutter app's Amiri. */
export const FONT_ARABIC = 'Amiri_400Regular';
/** Body font — mirrors the Flutter app's Outfit. */
export const FONT_BODY = 'Outfit_400Regular';
export const FONT_BODY_SEMIBOLD = 'Outfit_600SemiBold';

export function useHudaFonts() {
  const [outfitLoaded] = useOutfit({ Outfit_400Regular, Outfit_600SemiBold });
  const [cormorantLoaded] = useCormorant({ CormorantGaramond_600SemiBold });
  const [amiriLoaded] = useAmiri({ Amiri_400Regular });
  return outfitLoaded && cormorantLoaded && amiriLoaded;
}
