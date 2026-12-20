import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PatternBackground } from '../../src/components/PatternBackground';
import { StaggerItem } from '../../src/components/Reveal';
import { ScreenHeader } from '../../src/components/ScreenHeader';
import { spacing } from '../../src/theme/spacing';
import { PressableSurface } from '../../src/theme/Surface';
import { FONT_BODY, FONT_DISPLAY } from '../../src/theme/typography';
import { usePalette } from '../../src/theme/useThemeStore';

const ITEMS: Array<{ title: string; body: string; href: '/qibla' | '/dhikr' | '/adhkar' | '/daily-timings'; icon: keyof typeof Ionicons.glyphMap }> = [
  { title: 'Qibla', body: 'Direction of the Kaaba', href: '/qibla', icon: 'compass' },
  { title: 'Dhikr', body: 'A private counter on this device', href: '/dhikr', icon: 'radio-button-on' },
  { title: 'Adhkar', body: 'Morning, evening, and situational sets', href: '/adhkar', icon: 'book-outline' },
  { title: 'Daily timings', body: 'Sehri, Ishraq, Duha, Tahajjud, and more', href: '/daily-timings', icon: 'time-outline' },
];

export default function ExploreScreen() {
  const p = usePalette();
  const router = useRouter();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: p.background }} edges={['top']}>
      <PatternBackground />
      <ScreenHeader title="Explore" subtitle="Knowledge and worship tools, without a social feed." />
      <FlatList
        data={ITEMS}
        keyExtractor={(i) => i.title}
        contentContainerStyle={{ padding: spacing.lg, paddingTop: 0, paddingBottom: 120 }}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
        renderItem={({ item, index }) => (
          <StaggerItem index={index}>
            <PressableSurface
              style={{ padding: spacing.lg, flexDirection: 'row', alignItems: 'center', gap: spacing.md }}
              onPress={() => router.push(item.href)}
            >
              <View
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  backgroundColor: p.soft,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name={item.icon} size={20} color={p.gold} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: FONT_DISPLAY, fontSize: 20, color: p.foreground }}>
                  {item.title}
                </Text>
                <Text style={{ fontFamily: FONT_BODY, fontSize: 13, color: p.muted }}>{item.body}</Text>
              </View>
            </PressableSurface>
          </StaggerItem>
        )}
      />
    </SafeAreaView>
  );
}
