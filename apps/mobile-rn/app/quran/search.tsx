import { Stack, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { SearchScope, searchAyahs } from '../../src/features/quran/quranRepository';
import { Surface } from '../../src/theme/Surface';
import { FONT_ARABIC, FONT_BODY, FONT_BODY_SEMIBOLD } from '../../src/theme/typography';
import { usePalette } from '../../src/theme/useThemeStore';

const SCOPES: Array<{ value: SearchScope; label: string }> = [
  { value: 'both', label: 'Both' },
  { value: 'arabic', label: 'Arabic' },
  { value: 'translation', label: 'Translation' },
];

export default function SearchScreen() {
  const p = usePalette();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<SearchScope>('both');
  const results = useMemo(() => searchAyahs(query, scope), [query, scope]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: p.background }]}>
      <Stack.Screen options={{ title: 'Search', headerShown: true }} />
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search the Quran…"
        placeholderTextColor={p.muted}
        style={[styles.input, { borderColor: p.stroke, color: p.foreground, backgroundColor: p.card }]}
      />
      <View style={styles.scopeRow}>
        {SCOPES.map((s) => {
          const active = s.value === scope;
          return (
            <Pressable
              key={s.value}
              onPress={() => setScope(s.value)}
              style={[
                styles.scopeChip,
                { borderColor: active ? p.gold : p.stroke, backgroundColor: active ? p.soft : 'transparent' },
              ]}
            >
              <Text style={{ fontFamily: FONT_BODY, fontSize: 12, color: active ? p.gold : p.muted }}>
                {s.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <FlatList
        data={results}
        keyExtractor={(a) => `${a.surahNumber}_${a.ayahNumber}`}
        contentContainerStyle={{ padding: 16, paddingBottom: 48 }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              router.push({
                pathname: '/quran/[number]',
                params: { number: String(item.surahNumber), ayah: String(item.ayahNumber) },
              })
            }
          >
            <Surface style={styles.result}>
              <Text style={{ color: p.gold, fontSize: 11, fontFamily: FONT_BODY_SEMIBOLD }}>
                {item.surahNumber}:{item.ayahNumber}
              </Text>
              {scope !== 'translation' && (
                <Text style={{ fontFamily: FONT_ARABIC, fontSize: 20, color: p.foreground, textAlign: 'right' }}>
                  {item.textArabic}
                </Text>
              )}
              {scope !== 'arabic' && (
                <Highlighted
                  text={item.textTranslation}
                  query={query}
                  baseColor={p.muted}
                  highlightColor={p.gold}
                />
              )}
            </Surface>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

function Highlighted({
  text,
  query,
  baseColor,
  highlightColor,
}: {
  text: string;
  query: string;
  baseColor: string;
  highlightColor: string;
}) {
  const q = query.trim();
  if (!q) {
    return <Text style={{ fontFamily: FONT_BODY, fontSize: 13, color: baseColor, marginTop: 6 }}>{text}</Text>;
  }
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) {
    return <Text style={{ fontFamily: FONT_BODY, fontSize: 13, color: baseColor, marginTop: 6 }}>{text}</Text>;
  }
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + q.length);
  const after = text.slice(idx + q.length);
  return (
    <Text style={{ fontFamily: FONT_BODY, fontSize: 13, color: baseColor, marginTop: 6 }}>
      {before}
      <Text style={{ color: highlightColor, fontFamily: FONT_BODY_SEMIBOLD }}>{match}</Text>
      {after}
    </Text>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  input: {
    margin: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  scopeRow: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, marginBottom: 6 },
  scopeChip: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
  result: { padding: 14 },
});
