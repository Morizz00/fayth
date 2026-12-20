import * as Haptics from 'expo-haptics';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { withAlpha } from '../../theme/color';
import { Surface } from '../../theme/Surface';
import { usePalette } from '../../theme/useThemeStore';
import { FONT_BODY, FONT_BODY_SEMIBOLD, FONT_DISPLAY } from '../../theme/typography';
import { NAMAZ_PRAYERS, forDate, recentCompletion, saveForDate } from './namazChecklistRepository';

/** Today's five-prayer checklist, surfaced on Home so it's the first thing
 * seen each day. Port of the Flutter app's NamazChecklistCard. */
export function NamazChecklistCard() {
  const p = usePalette();
  const [done, setDone] = useState<Set<string>>(new Set());
  const [week, setWeek] = useState<number[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const today = new Date();
      const [d, w] = await Promise.all([forDate(today), recentCompletion()]);
      setDone(d);
      setWeek(w);
      setLoaded(true);
    })();
  }, []);

  const toggle = async (key: string) => {
    Haptics.selectionAsync();
    const next = new Set(done);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    setDone(next);
    await saveForDate(new Date(), next);
    setWeek(await recentCompletion());
  };

  const progress = loaded ? done.size / NAMAZ_PRAYERS.length : 0;

  return (
    <Surface style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={{ fontFamily: FONT_DISPLAY, fontSize: 20, color: p.foreground }}>
          Today&apos;s prayers
        </Text>
        <Text style={{ fontFamily: FONT_BODY, fontSize: 13, color: p.muted }}>
          {done.size} / {NAMAZ_PRAYERS.length}
        </Text>
      </View>

      <View style={[styles.progressTrack, { backgroundColor: p.soft }]}>
        <View
          style={[styles.progressFill, { width: `${progress * 100}%`, backgroundColor: p.gold }]}
        />
      </View>

      <View style={styles.chipsRow}>
        {NAMAZ_PRAYERS.map(({ key, label }) => {
          const checked = done.has(key);
          return (
            <Pressable
              key={key}
              onPress={() => toggle(key)}
              style={[
                styles.chip,
                {
                  backgroundColor: checked ? withAlpha(p.gold, 0.18) : p.soft,
                  borderColor: checked ? p.gold : 'transparent',
                },
              ]}
            >
              <Text
                style={{
                  fontFamily: checked ? FONT_BODY_SEMIBOLD : FONT_BODY,
                  fontSize: 12.5,
                  color: checked ? p.foreground : p.muted,
                }}
              >
                {checked ? '✓ ' : '○ '}
                {label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {week.length > 0 && (
        <>
          <View style={styles.weekRow}>
            {week.map((v, i) => (
              <View key={i} style={[styles.weekTrack, { backgroundColor: p.soft }]}>
                <View
                  style={[styles.weekFill, { width: `${v * 100}%`, backgroundColor: p.gold }]}
                />
              </View>
            ))}
          </View>
          <Text style={{ fontFamily: FONT_BODY, fontSize: 11, color: p.muted }}>Last 7 days</Text>
        </>
      )}
    </Surface>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16 },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  progressTrack: { height: 8, borderRadius: 999, overflow: 'hidden', marginBottom: 14 },
  progressFill: { height: '100%', borderRadius: 999 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  weekRow: { flexDirection: 'row', gap: 4, marginTop: 14, marginBottom: 4 },
  weekTrack: { flex: 1, height: 5, borderRadius: 999, overflow: 'hidden' },
  weekFill: { height: '100%', borderRadius: 999 },
});
