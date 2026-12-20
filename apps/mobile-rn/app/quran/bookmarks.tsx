import { Stack, useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getAyahs, getSurah } from '../../src/features/quran/quranRepository';
import { AyahRef, getBookmarks } from '../../src/features/quran/readingState';
import { Surface } from '../../src/theme/Surface';
import { FONT_ARABIC, FONT_BODY, FONT_BODY_SEMIBOLD } from '../../src/theme/typography';
import { usePalette } from '../../src/theme/useThemeStore';

export default function BookmarksScreen() {
  const p = usePalette();
  const router = useRouter();
  const [bookmarks, setBookmarks] = useState<AyahRef[]>([]);

  useFocusEffect(
    useCallback(() => {
      getBookmarks().then(setBookmarks);
    }, [])
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: p.background }}>
      <Stack.Screen options={{ title: 'Bookmarks', headerShown: true }} />
      {bookmarks.length === 0 ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
          <Text style={{ color: p.muted, fontFamily: FONT_BODY, textAlign: 'center' }}>
            No bookmarks yet. Tap the star on any ayah while reading.
          </Text>
        </View>
      ) : (
        <FlatList
          data={bookmarks}
          keyExtractor={(b) => `${b.surah}_${b.ayah}`}
          contentContainerStyle={{ padding: 16, paddingBottom: 48 }}
          ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          renderItem={({ item }) => {
            const surah = getSurah(item.surah);
            const ayah = getAyahs(item.surah).find((a) => a.ayahNumber === item.ayah);
            return (
              <Pressable
                onPress={() => router.push({ pathname: '/quran/[number]', params: { number: String(item.surah), ayah: String(item.ayah) } })}
              >
                <Surface style={{ padding: 14 }}>
                  <Text style={{ fontFamily: FONT_BODY_SEMIBOLD, color: p.foreground }}>
                    {surah?.nameTransliteration} {item.surah}:{item.ayah}
                  </Text>
                  {ayah && (
                    <Text
                      style={{ fontFamily: FONT_ARABIC, fontSize: 18, color: p.foreground, textAlign: 'right', marginTop: 6 }}
                      numberOfLines={2}
                    >
                      {ayah.textArabic}
                    </Text>
                  )}
                </Surface>
              </Pressable>
            );
          }}
        />
      )}
    </SafeAreaView>
  );
}
