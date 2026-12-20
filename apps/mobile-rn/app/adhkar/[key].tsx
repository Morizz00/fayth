import { Stack, useLocalSearchParams } from 'expo-router';
import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getAzkarCollections } from '../../src/features/adhkar/adhkarRepository';
import { Surface } from '../../src/theme/Surface';
import { FONT_ARABIC, FONT_BODY } from '../../src/theme/typography';
import { usePalette } from '../../src/theme/useThemeStore';

export default function AdhkarDetailScreen() {
  const p = usePalette();
  const { key } = useLocalSearchParams<{ key: string }>();
  const collection = getAzkarCollections().find((c) => c.key === key);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: p.background }}>
      <Stack.Screen options={{ title: collection?.title ?? 'Adhkar', headerShown: true }} />
      <FlatList
        data={collection?.items ?? []}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ padding: 16, paddingBottom: 48 }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={({ item }) => (
          <Surface style={{ padding: 14 }}>
            <Text style={{ fontFamily: FONT_ARABIC, fontSize: 22, color: p.foreground, textAlign: 'right' }}>
              {item.zekr}
            </Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
              <Text style={{ fontFamily: FONT_BODY, fontSize: 11, color: p.muted, flex: 1 }}>
                {item.bless}
              </Text>
              {item.repeat > 1 && (
                <Text style={{ fontFamily: FONT_BODY, fontSize: 11, color: p.gold }}>×{item.repeat}</Text>
              )}
            </View>
          </Surface>
        )}
      />
    </SafeAreaView>
  );
}
