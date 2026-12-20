import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { IconButton } from '../../src/components/IconButton';
import { PatternBackground } from '../../src/components/PatternBackground';
import { StaggerItem } from '../../src/components/Reveal';
import { ScreenHeader } from '../../src/components/ScreenHeader';
import { getJuzIndex, getPageIndex, getSurahs } from '../../src/features/quran/quranRepository';
import { withAlpha } from '../../src/theme/color';
import { radius, spacing } from '../../src/theme/spacing';
import { PressableSurface } from '../../src/theme/Surface';
import { FONT_ARABIC, FONT_BODY, FONT_BODY_SEMIBOLD } from '../../src/theme/typography';
import { usePalette } from '../../src/theme/useThemeStore';

type JumpMode = 'juz' | 'page' | null;

export default function QuranListScreen() {
  const p = usePalette();
  const router = useRouter();
  const surahs = getSurahs();
  const [jumpMode, setJumpMode] = useState<JumpMode>(null);

  const jumpTo = (surah: number, ayah: number) => {
    setJumpMode(null);
    router.push({ pathname: '/quran/[number]', params: { number: String(surah), ayah: String(ayah) } });
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: p.background }]} edges={['top']}>
      <PatternBackground />
      <ScreenHeader
        title="Quran"
        subtitle={`${surahs.length} surahs`}
        action={
          <View style={{ flexDirection: 'row', gap: 6 }}>
            <IconButton name="star" onPress={() => router.push('/quran/bookmarks')} size={16} />
            <IconButton name="search" onPress={() => router.push('/quran/search')} size={16} />
          </View>
        }
      />

      <View style={[styles.jumpStrip, { backgroundColor: withAlpha(p.gold, 0.08) }]}>
        <Pressable style={styles.jumpItem} onPress={() => setJumpMode('juz')}>
          <Ionicons name="layers-outline" size={15} color={p.gold} />
          <Text style={{ fontFamily: FONT_BODY_SEMIBOLD, fontSize: 12, color: p.foreground }}>
            Jump to Juz
          </Text>
        </Pressable>
        <View style={[styles.jumpDivider, { backgroundColor: withAlpha(p.gold, 0.25) }]} />
        <Pressable style={styles.jumpItem} onPress={() => setJumpMode('page')}>
          <Ionicons name="document-text-outline" size={15} color={p.gold} />
          <Text style={{ fontFamily: FONT_BODY_SEMIBOLD, fontSize: 12, color: p.foreground }}>
            Jump to Page
          </Text>
        </Pressable>
      </View>

      <FlatList
        data={surahs}
        keyExtractor={(s) => String(s.number)}
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: 120, gap: spacing.sm }}
        renderItem={({ item, index }) => (
          <StaggerItem index={index}>
            <PressableSurface
              style={styles.card}
              onPress={() => router.push(`/quran/${item.number}`)}
            >
              <View style={[styles.accentBar, { backgroundColor: p.gold }]} />
              <View style={[styles.badge, { backgroundColor: p.soft }]}>
                <Text style={{ color: p.gold, fontSize: 13, fontFamily: FONT_BODY_SEMIBOLD }}>
                  {item.number}
                </Text>
              </View>
              <View style={{ flex: 1, marginLeft: spacing.md }}>
                <Text style={{ fontFamily: FONT_BODY_SEMIBOLD, color: p.foreground, fontSize: 15 }}>
                  {item.nameTransliteration}
                </Text>
                <Text style={{ fontFamily: FONT_BODY, fontSize: 12, color: p.muted }}>
                  {item.nameTranslation} · {item.ayahCount} ayahs
                </Text>
              </View>
              <Text style={{ fontFamily: FONT_ARABIC, fontSize: 24, color: p.gold }}>
                {item.nameArabic}
              </Text>
            </PressableSurface>
          </StaggerItem>
        )}
      />

      <Modal visible={jumpMode !== null} transparent animationType="fade" onRequestClose={() => setJumpMode(null)}>
        <Pressable style={styles.backdrop} onPress={() => setJumpMode(null)}>
          <View style={[styles.sheet, { backgroundColor: p.card }]}>
            <FlatList
              data={jumpMode === 'juz' ? getJuzIndex() : getPageIndex()}
              keyExtractor={(e) => String(e.number)}
              numColumns={5}
              renderItem={({ item }) => (
                <Pressable
                  style={[styles.jumpCell, { borderColor: p.stroke }]}
                  onPress={() => jumpTo(item.surahNumber, item.ayahNumber)}
                >
                  <Text style={{ color: p.foreground, fontFamily: FONT_BODY }}>{item.number}</Text>
                </Pressable>
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  jumpStrip: {
    flexDirection: 'row',
    marginHorizontal: spacing.lg,
    marginBottom: spacing.sm,
    borderRadius: radius.md,
    overflow: 'hidden',
  },
  jumpItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
  },
  jumpDivider: { width: 1 },
  card: { flexDirection: 'row', alignItems: 'center', padding: spacing.md, overflow: 'hidden' },
  accentBar: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 4 },
  badge: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginLeft: 6 },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  sheet: { maxHeight: '60%', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 12 },
  jumpCell: {
    flex: 1,
    margin: 4,
    aspectRatio: 1,
    borderWidth: 1,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
