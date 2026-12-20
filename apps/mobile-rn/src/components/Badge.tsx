import { StyleSheet, Text, View } from 'react-native';

import { radius, spacing } from '../theme/spacing';
import { FONT_BODY } from '../theme/typography';
import { usePalette } from '../theme/useThemeStore';
import { withAlpha } from '../theme/color';

/** Small pill label — revelation place, ayah counts, juz numbers, the
 * "commonly observed" heuristic disclaimers on Daily Timings, etc. */
export function Badge({
  children,
  tone = 'gold',
}: {
  children: string;
  tone?: 'gold' | 'muted';
}) {
  const p = usePalette();
  const color = tone === 'gold' ? p.gold : p.muted;
  return (
    <View style={[styles.badge, { backgroundColor: withAlpha(color, 0.14) }]}>
      <Text style={[styles.text, { color }]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
  },
  text: { fontFamily: FONT_BODY, fontSize: 10.5, letterSpacing: 0.4 },
});
