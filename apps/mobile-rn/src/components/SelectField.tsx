import { useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { FONT_BODY } from '../theme/typography';
import { usePalette } from '../theme/useThemeStore';

/** A minimal tap-to-open list picker — stand-in for the Flutter app's
 * DropdownButtonFormField, without pulling in a native picker dependency. */
export function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: Array<{ value: T; label: string }>;
  onChange: (value: T) => void;
}) {
  const p = usePalette();
  const [open, setOpen] = useState(false);
  const current = options.find((o) => o.value === value)?.label ?? value;

  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        style={[styles.field, { borderColor: p.stroke, backgroundColor: p.card }]}
      >
        <Text style={{ fontFamily: FONT_BODY, fontSize: 12, color: p.muted }}>{label}</Text>
        <Text style={{ fontFamily: FONT_BODY, color: p.foreground }} numberOfLines={1}>
          {current}
        </Text>
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <View style={[styles.sheet, { backgroundColor: p.card }]}>
            <FlatList
              data={options}
              keyExtractor={(o) => o.value}
              renderItem={({ item }) => (
                <Pressable
                  style={styles.option}
                  onPress={() => {
                    onChange(item.value);
                    setOpen(false);
                  }}
                >
                  <Text
                    style={{
                      fontFamily: FONT_BODY,
                      color: item.value === value ? p.gold : p.foreground,
                    }}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              )}
              ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: p.stroke }} />}
            />
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  field: { borderWidth: 1, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10 },
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  sheet: { maxHeight: '60%', borderTopLeftRadius: 20, borderTopRightRadius: 20, paddingVertical: 8 },
  option: { paddingHorizontal: 20, paddingVertical: 14 },
});
