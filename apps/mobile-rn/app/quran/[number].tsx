import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, Share, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Badge } from '../../src/components/Badge';
import { IconButton } from '../../src/components/IconButton';
import { Ayah, getAyahs, getSurah } from '../../src/features/quran/quranRepository';
import { useAyahPlayer } from '../../src/features/quran/useAyahPlayer';
import {
  DEFAULT_ARABIC_FONT_SIZE,
  getArabicFontSize,
  getBookmarks,
  getLastRead,
  getReadingMode,
  setArabicFontSize,
  setLastRead,
  setReadingMode,
  toggleBookmark,
} from '../../src/features/quran/readingState';
import { withAlpha } from '../../src/theme/color';
import { spacing } from '../../src/theme/spacing';
import { Surface } from '../../src/theme/Surface';
import { FONT_ARABIC, FONT_BODY, FONT_BODY_SEMIBOLD, FONT_DISPLAY } from '../../src/theme/typography';
import { usePalette } from '../../src/theme/useThemeStore';

const READING_SEPIA = {
  background: '#F7EFDD',
  foreground: '#2B2011',
};

export default function SurahScreen() {
  const p = usePalette();
  const { number, ayah: initialAyahParam } = useLocalSearchParams<{ number: string; ayah?: string }>();
  const surahNumber = Number(number);
  const surah = getSurah(surahNumber);
  const ayahs = useMemo(() => getAyahs(surahNumber), [surahNumber]);

  const listRef = useRef<FlatList<Ayah>>(null);
  const [fontSize, setFontSize] = useState(DEFAULT_ARABIC_FONT_SIZE);
  const [readingMode, setReadingModeState] = useState(false);
  const [bookmarks, setBookmarks] = useState<Set<number>>(new Set());
  const { playingIndex, isPlaying, error, playSingle, playFrom, stop } = useAyahPlayer(ayahs);

  useEffect(() => {
    (async () => {
      const [size, mode, marks] = await Promise.all([
        getArabicFontSize(),
        getReadingMode(),
        getBookmarks(),
      ]);
      setFontSize(size);
      setReadingModeState(mode);
      setBookmarks(new Set(marks.filter((m) => m.surah === surahNumber).map((m) => m.ayah)));

      const targetAyah = initialAyahParam ? Number(initialAyahParam) : (await getLastRead()).ayah;
      if (targetAyah > 1) {
        const index = ayahs.findIndex((a) => a.ayahNumber === targetAyah);
        if (index > 0) {
          setTimeout(() => listRef.current?.scrollToIndex({ index, animated: false }), 50);
        }
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [surahNumber]);

  useEffect(() => {
    return () => {
      stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const persistLastRead = (ayahNumber: number) => {
    setLastRead({ surah: surahNumber, ayah: ayahNumber });
  };

  const onToggleBookmark = async (ayahNumber: number) => {
    const next = await toggleBookmark({ surah: surahNumber, ayah: ayahNumber });
    setBookmarks(new Set(next.filter((m) => m.surah === surahNumber).map((m) => m.ayah)));
  };

  const onShare = (a: Ayah) => {
    Share.share({
      message: `${a.textArabic}\n\n${a.textTranslation}\n\n— Quran ${a.surahNumber}:${a.ayahNumber}`,
    });
  };

  const changeFontSize = (delta: number) => {
    const next = Math.min(36, Math.max(16, fontSize + delta));
    setFontSize(next);
    setArabicFontSize(next);
  };

  const toggleReadingMode = () => {
    const next = !readingMode;
    setReadingModeState(next);
    setReadingMode(next);
  };

  const bg = readingMode ? READING_SEPIA.background : p.background;
  const fg = readingMode ? READING_SEPIA.foreground : p.foreground;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bg }]}>
      <Stack.Screen
        options={{
          title: surah?.nameTransliteration ?? 'Surah',
          headerShown: true,
          headerRight: () => (
            <View style={{ flexDirection: 'row', gap: 6 }}>
              <IconButton name="remove-circle-outline" onPress={() => changeFontSize(-2)} size={18} />
              <IconButton name="add-circle-outline" onPress={() => changeFontSize(2)} size={18} />
              <IconButton name="book-outline" onPress={toggleReadingMode} active={readingMode} size={18} />
            </View>
          ),
        }}
      />

      {error && (
        <View style={[styles.errorBanner, { backgroundColor: withAlpha('#B3261E', 0.12) }]}>
          <Text style={{ color: '#B3261E', fontSize: 12, fontFamily: FONT_BODY }}>
            Couldn&apos;t load audio — check your connection.
          </Text>
        </View>
      )}

      <FlatList
        ref={listRef}
        data={ayahs}
        keyExtractor={(a) => String(a.ayahNumber)}
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: 48 }}
        onScrollToIndexFailed={({ index }) =>
          setTimeout(() => listRef.current?.scrollToIndex({ index, animated: false }), 100)
        }
        onViewableItemsChanged={({ viewableItems }) => {
          const first = viewableItems[0]?.item as Ayah | undefined;
          if (first) persistLastRead(first.ayahNumber);
        }}
        viewabilityConfig={{ itemVisiblePercentThreshold: 60 }}
        ListHeaderComponent={
          surah ? (
            <View style={{ marginBottom: spacing.lg, alignItems: 'center' }}>
              <Text style={{ fontFamily: FONT_DISPLAY, fontSize: 28, color: fg }}>
                {surah.nameTransliteration}
              </Text>
              <Text style={{ fontFamily: FONT_ARABIC, fontSize: 22, color: p.gold, marginTop: 2 }}>
                {surah.nameArabic}
              </Text>
              <View style={{ flexDirection: 'row', gap: 6, marginTop: 8 }}>
                <Badge tone="muted">{surah.revelationPlace}</Badge>
                <Badge tone="muted">{`${surah.ayahCount} ayahs`}</Badge>
              </View>
              <Pressable
                onPress={() => (isPlaying ? stop() : playFrom(0))}
                style={[styles.playSurah, { borderColor: p.gold }]}
              >
                <Text style={{ color: p.gold, fontFamily: FONT_BODY_SEMIBOLD, fontSize: 13 }}>
                  {isPlaying ? '⏸ Pause' : '▶ Play surah'}
                </Text>
              </Pressable>
              {surahNumber !== 9 && (
                <Text style={{ fontFamily: FONT_ARABIC, fontSize: fontSize + 2, color: fg, marginTop: 20 }}>
                  بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                </Text>
              )}
            </View>
          ) : null
        }
        renderItem={({ item, index }) => {
          const isCurrent = playingIndex === index;
          const bookmarked = bookmarks.has(item.ayahNumber);
          return (
            <Surface
              style={[
                styles.ayah,
                {
                  backgroundColor: readingMode ? '#FFFBF0' : p.card,
                  borderColor: isCurrent ? p.gold : withAlpha(p.gold, 0.25),
                  borderWidth: isCurrent ? 1.5 : 1,
                },
              ]}
            >
              <View style={styles.ayahTopRow}>
                <Badge>{String(item.ayahNumber)}</Badge>
                <View style={{ flexDirection: 'row', gap: 4 }}>
                  <IconButton
                    name={isCurrent && isPlaying ? 'pause' : 'play'}
                    onPress={() => (isCurrent && isPlaying ? stop() : playSingle(index))}
                    size={16}
                  />
                  <IconButton
                    name={bookmarked ? 'star' : 'star-outline'}
                    onPress={() => onToggleBookmark(item.ayahNumber)}
                    active={bookmarked}
                    size={16}
                  />
                  <IconButton name="share-outline" onPress={() => onShare(item)} size={16} />
                </View>
              </View>
              <Text style={{ fontFamily: FONT_ARABIC, fontSize, color: fg, textAlign: 'right', lineHeight: fontSize * 1.9 }}>
                {item.textArabic}
              </Text>
              <Text style={{ fontFamily: FONT_BODY, fontSize: 14, color: readingMode ? '#6B5B3A' : p.muted, marginTop: 8 }}>
                {item.textTranslation}
              </Text>
            </Surface>
          );
        }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  ayah: { padding: 14 },
  ayahTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  playSurah: {
    marginTop: 14,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  errorBanner: { marginHorizontal: spacing.lg, marginTop: spacing.sm, padding: spacing.sm, borderRadius: 10 },
});
