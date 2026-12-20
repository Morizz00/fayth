import { MotiView } from 'moti';
import type { PropsWithChildren } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

/** Fade+slide entrance, mirrors the Flutter app's Reveal (flutter_animate). */
export function Reveal({
  delay = 0,
  style,
  children,
}: PropsWithChildren<{ delay?: number; style?: StyleProp<ViewStyle> }>) {
  return (
    <MotiView
      style={style}
      from={{ opacity: 0, translateY: 10 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{ type: 'timing', duration: 420, delay }}
    >
      {children}
    </MotiView>
  );
}

/** Reveal with an index-derived stagger delay, mirrors StaggerItem. */
export function StaggerItem({
  index,
  style,
  children,
}: PropsWithChildren<{ index: number; style?: StyleProp<ViewStyle> }>) {
  const step = Math.min(Math.max(index, 0), 10);
  return (
    <Reveal delay={45 * step} style={style}>
      {children}
    </Reveal>
  );
}
