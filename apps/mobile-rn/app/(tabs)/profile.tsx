import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ScreenHeader } from '../../src/components/ScreenHeader';
import { KISWAH_ERAS, kiswahPalettes } from '../../src/theme/palettes';
import { spacing } from '../../src/theme/spacing';
import { PressableSurface } from '../../src/theme/Surface';
import { FONT_BODY_SEMIBOLD } from '../../src/theme/typography';
import { usePalette, useThemeStore } from '../../src/theme/useThemeStore';

export default function ProfileScreen() {
  const p = usePalette();
  const era = useThemeStore((s) => s.era);
  const setEra = useThemeStore((s) => s.setEra);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: p.background }} edges={['top']}>
      <ScreenHeader title="Profile" subtitle="Choose the Kiswah era that colors the whole app." />
      <FlatList
        data={KISWAH_ERAS}
        keyExtractor={(e) => e}
        contentContainerStyle={{ padding: spacing.lg, paddingTop: 0 }}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
        renderItem={({ item }) => {
          const palette = kiswahPalettes[item];
          const selected = item === era;
          return (
            <PressableSurface
              onPress={() => setEra(item)}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 12,
                padding: spacing.md + 2,
                borderColor: selected ? p.gold : undefined,
              }}
            >
              <View style={{ flexDirection: 'row' }}>
                <View style={[swatchStyle, { backgroundColor: palette.accent }]} />
                <View style={[swatchStyle, { backgroundColor: palette.gold }]} />
                <View style={[swatchStyle, { backgroundColor: palette.hero }]} />
              </View>
              <Text style={{ fontFamily: FONT_BODY_SEMIBOLD, color: p.foreground, flex: 1 }}>
                {palette.label}
              </Text>
              {selected && <Text style={{ color: p.gold, fontSize: 16 }}>✓</Text>}
            </PressableSurface>
          );
        }}
      />
    </SafeAreaView>
  );
}

const swatchStyle = {
  width: 18,
  height: 18,
  borderRadius: 9,
  marginRight: -6,
  borderWidth: 1,
  borderColor: '#fff',
} as const;
