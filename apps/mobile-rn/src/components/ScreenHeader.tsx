import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { spacing } from '../theme/spacing';
import { FONT_BODY, FONT_DISPLAY } from '../theme/typography';
import { usePalette } from '../theme/useThemeStore';

/** The big display-title + muted subtitle pattern repeated across every
 * screen, with an optional trailing action slot (search icon, filter, …). */
export function ScreenHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  const p = usePalette();
  return (
    <View style={styles.row}>
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: FONT_DISPLAY, fontSize: 32, color: p.foreground }}>{title}</Text>
        {subtitle && (
          <Text style={{ fontFamily: FONT_BODY, fontSize: 13, color: p.muted, marginTop: 2 }}>
            {subtitle}
          </Text>
        )}
      </View>
      {action}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
    gap: spacing.md,
  },
});
