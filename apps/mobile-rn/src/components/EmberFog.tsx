import { useEffect } from 'react';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

/** Slow-drifting, soft-edged blobs tinted by the active era's colors — the
 * RN equivalent of the Flutter app's `EmberFog` CustomPainter (itself the
 * mobile analog of the web app's Vanta fog). No WebGL here, just three
 * looping Reanimated blobs. Respects reduced-motion. */
export function EmberFog({ colors }: { colors: [string, string, string] }) {
  const t1 = useSharedValue(0);
  const t2 = useSharedValue(0);
  const t3 = useSharedValue(0);

  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then((reduced) => {
      if (!mounted || reduced) return;
      t1.value = withRepeat(withTiming(1, { duration: 9000, easing: Easing.inOut(Easing.sin) }), -1, true);
      t2.value = withRepeat(withTiming(1, { duration: 13000, easing: Easing.inOut(Easing.sin) }), -1, true);
      t3.value = withRepeat(withTiming(1, { duration: 17000, easing: Easing.inOut(Easing.sin) }), -1, true);
    });
    return () => {
      mounted = false;
      cancelAnimation(t1);
      cancelAnimation(t2);
      cancelAnimation(t3);
    };
  }, []);

  const style1 = useAnimatedStyle(() => ({
    transform: [
      { translateX: t1.value * 40 - 20 },
      { translateY: t1.value * -30 + 15 },
    ],
    opacity: 0.35,
  }));
  const style2 = useAnimatedStyle(() => ({
    transform: [
      { translateX: t2.value * -35 + 10 },
      { translateY: t2.value * 25 },
    ],
    opacity: 0.3,
  }));
  const style3 = useAnimatedStyle(() => ({
    transform: [
      { translateX: t3.value * 25 },
      { translateY: t3.value * -20 + 30 },
    ],
    opacity: 0.25,
  }));

  return (
    <View style={styles.container} pointerEvents="none">
      <Animated.View style={[styles.blob, { backgroundColor: colors[0] }, style1]} />
      <Animated.View style={[styles.blob, { backgroundColor: colors[1], left: '50%' }, style2]} />
      <Animated.View style={[styles.blob, { backgroundColor: colors[2], top: '40%' }, style3]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { ...StyleSheet.absoluteFill, overflow: 'hidden' },
  blob: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 999,
    opacity: 0.3,
  },
});
