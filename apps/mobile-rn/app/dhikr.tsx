import { Stack } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getString, HudaStorageKeys, setString } from '../src/storage/hudaStorage';
import { FONT_BODY, FONT_DISPLAY } from '../src/theme/typography';
import { usePalette } from '../src/theme/useThemeStore';

export default function DhikrScreen() {
  const p = usePalette();
  const [count, setCount] = useState(0);

  useEffect(() => {
    getString(HudaStorageKeys.dhikrCount).then((v) => {
      if (v) setCount(parseInt(v, 10) || 0);
    });
  }, []);

  const increment = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const next = count + 1;
    setCount(next);
    setString(HudaStorageKeys.dhikrCount, String(next));
  };

  const reset = () => {
    Haptics.selectionAsync();
    setCount(0);
    setString(HudaStorageKeys.dhikrCount, '0');
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: p.background }]}>
      <Stack.Screen options={{ title: 'Dhikr', headerShown: true }} />
      <View style={styles.header}>
        <Text style={{ fontFamily: FONT_DISPLAY, fontSize: 32, color: p.foreground }}>Dhikr</Text>
        <Text style={{ fontFamily: FONT_BODY, fontSize: 13, color: p.muted }}>
          A private counter, kept only on this device.
        </Text>
      </View>

      <View style={styles.center}>
        <Pressable
          onPress={increment}
          style={[styles.counter, { backgroundColor: p.accent, borderColor: p.gold }]}
        >
          <Text style={{ fontSize: 56, color: p.accentFg, fontFamily: FONT_DISPLAY }}>{count}</Text>
        </Pressable>
        <Text style={{ color: p.muted, marginTop: 16, fontFamily: FONT_BODY }}>Tap to count</Text>
        <Pressable onPress={reset} style={{ marginTop: 20 }}>
          <Text style={{ color: p.gold, fontFamily: FONT_BODY }}>Reset</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 60 },
  counter: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
