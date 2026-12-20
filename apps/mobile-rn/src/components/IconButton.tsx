import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet } from 'react-native';

import { withAlpha } from '../theme/color';
import { usePalette } from '../theme/useThemeStore';

/** Consistent circular tap target wrapping @expo/vector-icons — replaces
 * the ad-hoc Unicode glyphs (⌕, ›, ✓) used as stand-ins early on. */
export function IconButton({
  name,
  onPress,
  active,
  size = 20,
}: {
  name: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  active?: boolean;
  size?: number;
}) {
  const p = usePalette();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: active ? withAlpha(p.gold, 0.18) : withAlpha(p.stroke, 0.5),
          opacity: pressed ? 0.6 : 1,
        },
      ]}
    >
      <Ionicons name={name} size={size} color={active ? p.gold : p.foreground} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
