import { StyleSheet, Text, View } from 'react-native';

import { withAlpha } from '../theme/color';
import { spacing } from '../theme/spacing';
import { FONT_BODY } from '../theme/typography';
import { usePalette } from '../theme/useThemeStore';

/** A thin gold hairline + label separating Home's sections, instead of
 * plain marginTop spacing — sections visually separate rather than stack. */
export function SectionDivider({ label }: { label: string }) {
  const p = usePalette();
  return (
    <View style={styles.row}>
      <Text style={{ fontFamily: FONT_BODY, fontSize: 11, letterSpacing: 1.5, color: p.gold }}>
        {label.toUpperCase()}
      </Text>
      <View style={[styles.line, { backgroundColor: withAlpha(p.gold, 0.3) }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginVertical: spacing.md },
  line: { flex: 1, height: 1 },
});
