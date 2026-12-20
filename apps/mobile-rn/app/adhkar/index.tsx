import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { StaggerItem } from '../../src/components/Reveal';
import { ScreenHeader } from '../../src/components/ScreenHeader';
import { getAzkarCollections } from '../../src/features/adhkar/adhkarRepository';
import { spacing } from '../../src/theme/spacing';
import { PressableSurface } from '../../src/theme/Surface';
import { FONT_BODY, FONT_DISPLAY } from '../../src/theme/typography';
import { usePalette } from '../../src/theme/useThemeStore';

const ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  sabah: 'sunny-outline',
  masaa: 'moon-outline',
  after_prayer: 'checkmark-done-outline',
  home: 'home-outline',
  food: 'restaurant-outline',
  sleep: 'bed-outline',
  travel: 'airplane-outline',
  wudu: 'water-outline',
  mosque: 'business-outline',
};

export default function AdhkarListScreen() {
  const p = usePalette();
  const router = useRouter();
  const collections = getAzkarCollections();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: p.background }]}>
      <Stack.Screen options={{ title: 'Adhkar', headerShown: true }} />
      <ScreenHeader title="Adhkar" subtitle="Arabic text, referenced per item. Source: Hisnul Muslim." />
      <View style={styles.grid}>
        {collections.map((c, i) => (
          <StaggerItem key={c.key} index={i} style={styles.gridItem}>
            <PressableSurface style={styles.tile} onPress={() => router.push(`/adhkar/${c.key}`)}>
              <View style={[styles.avatar, { backgroundColor: p.soft }]}>
                <Ionicons name={ICONS[c.key] ?? 'book-outline'} size={18} color={p.gold} />
              </View>
              <View>
                <Text style={{ fontFamily: FONT_DISPLAY, fontSize: 17, color: p.foreground }}>
                  {c.title}
                </Text>
                <Text style={{ fontFamily: FONT_BODY, fontSize: 12, color: p.muted }}>
                  {c.items.length} items
                </Text>
              </View>
            </PressableSurface>
          </StaggerItem>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: spacing.md, gap: spacing.md },
  gridItem: { width: '46%' },
  tile: { padding: spacing.md + 2, height: 100, justifyContent: 'space-between' },
  avatar: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
});
