import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import type { ComponentProps } from 'react';

type BottomTabBarProps = NonNullable<ComponentProps<typeof Tabs>['tabBar']> extends (
  props: infer P
) => any
  ? P
  : never;
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { withAlpha } from '../../src/theme/color';
import { FONT_BODY, FONT_BODY_SEMIBOLD } from '../../src/theme/typography';
import { usePalette } from '../../src/theme/useThemeStore';

const ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  index: 'home',
  quran: 'book',
  prayer: 'time',
  explore: 'compass',
  profile: 'person',
};

/** Floating pill-shaped tab bar, inset from the screen edges, with a
 * filled gold pill behind the active icon — replaces the stock edge-to-edge
 * bar, which was the single most repeated flat/generic surface in the app. */
function FloatingTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const p = usePalette();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.wrap, { paddingBottom: Math.max(insets.bottom, 12) }]} pointerEvents="box-none">
      <View style={[styles.bar, { backgroundColor: p.card, borderColor: withAlpha(p.gold, 0.2) }]}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const focused = state.index === index;
          const label = (options.title ?? route.name) as string;

          const onPress = () => {
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
          };

          return (
            <Pressable key={route.key} onPress={onPress} style={styles.item}>
              <View
                style={[
                  styles.iconPill,
                  focused && { backgroundColor: withAlpha(p.gold, 0.18) },
                ]}
              >
                <Ionicons name={ICONS[route.name] ?? 'ellipse'} size={22} color={focused ? p.gold : p.muted} />
              </View>
              <Text
                style={{
                  fontFamily: focused ? FONT_BODY_SEMIBOLD : FONT_BODY,
                  fontSize: 10.5,
                  color: focused ? p.gold : p.muted,
                  marginTop: 2,
                }}
              >
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs tabBar={(props) => <FloatingTabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="quran" options={{ title: 'Quran' }} />
      <Tabs.Screen name="prayer" options={{ title: 'Prayer' }} />
      <Tabs.Screen name="explore" options={{ title: 'Explore' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 16 },
  bar: {
    flexDirection: 'row',
    borderRadius: 28,
    borderWidth: 1,
    paddingVertical: 8,
    paddingHorizontal: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  item: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingVertical: 4 },
  iconPill: {
    width: 40,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
