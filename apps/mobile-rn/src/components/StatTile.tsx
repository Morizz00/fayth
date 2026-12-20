import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { withAlpha } from '../theme/color';
import { radius, spacing } from '../theme/spacing';
import { FONT_BODY, FONT_DISPLAY } from '../theme/typography';
import { usePalette } from '../theme/useThemeStore';

export function StatTile({
  icon,
  value,
  label,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  value: string;
  label: string;
}) {
  const p = usePalette();
  return (
    <View style={[styles.tile, { backgroundColor: p.card, borderColor: withAlpha(p.gold, 0.2) }]}>
      <Ionicons name={icon} size={16} color={p.gold} />
      <Text style={{ fontFamily: FONT_DISPLAY, fontSize: 20, color: p.foreground, marginTop: 4 }}>
        {value}
      </Text>
      <Text style={{ fontFamily: FONT_BODY, fontSize: 10.5, color: p.muted }}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    borderWidth: 1,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
});
