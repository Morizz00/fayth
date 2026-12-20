import { LinearGradient } from 'expo-linear-gradient';
import { MotiPressable } from 'moti/interactions';
import type { PropsWithChildren } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { withAlpha } from './color';
import { usePalette } from './useThemeStore';

/** The bordered, gently-shadowed card look used throughout — mirrors the
 * Flutter app's `HudaTheme.surface` BoxDecoration. */
export function Surface({
  style,
  children,
}: PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
  const p = usePalette();
  return (
    <View
      style={[
        styles.surface,
        {
          backgroundColor: p.card,
          borderColor: withAlpha(p.gold, 0.25),
          shadowColor: withAlpha(p.stroke, 0.5),
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

/** A Surface with a tactile press state (slight scale + opacity dip) —
 * used for anything tappable, so every card in the app feels the same. */
export function PressableSurface({
  style,
  onPress,
  children,
}: PropsWithChildren<{ style?: StyleProp<ViewStyle>; onPress: () => void }>) {
  const p = usePalette();
  return (
    <MotiPressable
      onPress={onPress}
      animate={({ pressed }) => {
        'worklet';
        return { scale: pressed ? 0.97 : 1, opacity: pressed ? 0.85 : 1 };
      }}
    >
      <View
        style={[
          styles.surface,
          {
            backgroundColor: p.card,
            borderColor: withAlpha(p.gold, 0.25),
            shadowColor: withAlpha(p.stroke, 0.5),
          },
          style,
        ]}
      >
        {children}
      </View>
    </MotiPressable>
  );
}

/** Gradient background used behind the hero (next-prayer card, etc.) —
 * mirrors the Flutter app's `HudaTheme.heroSurface`. */
export function HeroSurface({
  style,
  children,
}: PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
  const p = usePalette();
  return (
    <LinearGradient
      colors={[p.hero, p.heroDeep]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.hero, { shadowColor: withAlpha(p.heroDeep, 0.45) }, style]}
    >
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  surface: {
    borderRadius: 20,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 18,
    elevation: 4,
  },
  hero: {
    borderRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 1,
    shadowRadius: 24,
    elevation: 6,
  },
});
