import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmberFog } from '../../src/components/EmberFog';
import { IconButton } from '../../src/components/IconButton';
import { PatternBackground } from '../../src/components/PatternBackground';
import { Reveal } from '../../src/components/Reveal';
import { SectionDivider } from '../../src/components/SectionDivider';
import { StatTile } from '../../src/components/StatTile';
import { forDate, NAMAZ_PRAYERS } from '../../src/features/checklist/namazChecklistRepository';
import { NamazChecklistCard } from '../../src/features/checklist/NamazChecklistCard';
import { currentStreak } from '../../src/features/checklist/streak';
import { nextPrayerTime } from '../../src/features/prayer/prayerRepository';
import { usePrayerTimes } from '../../src/features/prayer/usePrayerTimes';
import { getSurah } from '../../src/features/quran/quranRepository';
import { AyahRef, getLastRead } from '../../src/features/quran/readingState';
import { getString, HudaStorageKeys } from '../../src/storage/hudaStorage';
import { spacing } from '../../src/theme/spacing';
import { HeroSurface, PressableSurface } from '../../src/theme/Surface';
import { FONT_ARABIC, FONT_BODY, FONT_DISPLAY } from '../../src/theme/typography';
import { usePalette } from '../../src/theme/useThemeStore';

function greeting(hour: number) {
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

function formatCountdown(ms: number) {
  if (ms < 0) return '00:00:00';
  const totalSeconds = Math.floor(ms / 1000);
  const h = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const s = String(totalSeconds % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

export default function HomeScreen() {
  const p = usePalette();
  const router = useRouter();
  const { status, result } = usePrayerTimes();
  const [now, setNow] = useState(new Date());
  const [lastRead, setLastRead] = useState<AyahRef>({ surah: 1, ayah: 1 });
  const [stats, setStats] = useState({ prayerPct: 0, dhikr: 0, streak: 0 });

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    getLastRead().then(setLastRead);
    (async () => {
      const [done, dhikrRaw, streak] = await Promise.all([
        forDate(new Date()),
        getString(HudaStorageKeys.dhikrCount),
        currentStreak(),
      ]);
      setStats({
        prayerPct: Math.round((done.size / NAMAZ_PRAYERS.length) * 100),
        dhikr: dhikrRaw ? parseInt(dhikrRaw, 10) || 0 : 0,
        streak,
      });
    })();
  }, []);

  const next = result ? result.times.nextPrayer(now) : null;
  const nextAt = result ? nextPrayerTime(result.times, now) : null;
  const remainingMs = nextAt ? nextAt.getTime() - now.getTime() : null;
  const lastReadSurah = getSurah(lastRead.surah);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: p.background }]} edges={['top']}>
      <PatternBackground />
      <ScrollView contentContainerStyle={styles.content}>
        <Reveal>
          <Text style={{ fontSize: 11, letterSpacing: 2, color: p.gold, fontFamily: FONT_BODY }}>
            {greeting(now.getHours()).toUpperCase()}
          </Text>
          <Text style={{ fontFamily: FONT_DISPLAY, fontSize: 40, color: p.foreground }}>HUDA</Text>
          <Text style={{ fontFamily: FONT_ARABIC, fontSize: 26, color: p.gold }}>هُدًى</Text>
        </Reveal>

        <Reveal delay={60} style={{ marginTop: spacing.lg }}>
          <View style={styles.statsRow}>
            <StatTile icon="checkmark-circle" value={`${stats.prayerPct}%`} label="Prayers today" />
            <StatTile icon="radio-button-on" value={String(stats.dhikr)} label="Dhikr count" />
            <StatTile icon="flame" value={String(stats.streak)} label="Day streak" />
          </View>
        </Reveal>

        <Reveal delay={120} style={{ marginTop: spacing.lg }}>
          <HeroSurface style={styles.hero}>
            <EmberFog colors={[p.gold, p.accent, p.gold]} />
            <Ionicons
              name="moon"
              size={64}
              color={p.gold}
              style={{ position: 'absolute', right: -8, top: -8, opacity: 0.12 }}
            />
            <View>
              <Text style={{ fontSize: 11, letterSpacing: 2, color: p.gold, fontFamily: FONT_BODY }}>
                {status === 'locating'
                  ? 'FINDING LOCATION'
                  : status === 'denied'
                    ? 'PRAYER TIMES'
                    : 'NEXT PRAYER'}
              </Text>
              <Text style={{ color: p.heroFg, fontSize: 30, fontWeight: '600', marginTop: 8 }}>
                {status === 'locating'
                  ? 'Next prayer'
                  : status === 'denied' || !next
                    ? 'Set your location'
                    : capitalize(next)}
              </Text>
              {status === 'denied' && (
                <Text style={{ color: p.heroFg, opacity: 0.7, fontSize: 13, marginTop: 8 }}>
                  Allow location access on the Prayer tab.
                </Text>
              )}
              {remainingMs !== null && (
                <Text style={{ color: p.gold, fontSize: 22, marginTop: 6 }}>
                  {formatCountdown(remainingMs)}
                </Text>
              )}
            </View>
          </HeroSurface>
        </Reveal>

        <SectionDivider label="Today's prayers" />

        <Reveal delay={180}>
          <NamazChecklistCard />
        </Reveal>

        <SectionDivider label="Today's Quran" />

        <Reveal delay={240}>
          <View style={styles.sectionHeadRow}>
            <Text style={{ fontFamily: FONT_BODY, fontSize: 13, color: p.muted }}>
              A quiet place to continue
            </Text>
            <IconButton name="chevron-forward" onPress={() => router.push('/quran')} size={16} />
          </View>
          <PressableSurface
            style={styles.quranCard}
            onPress={() =>
              router.push({
                pathname: '/quran/[number]',
                params: { number: String(lastRead.surah), ayah: String(lastRead.ayah) },
              })
            }
          >
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 10, letterSpacing: 1.5, color: p.gold, fontFamily: FONT_BODY }}>
                CONTINUE READING
              </Text>
              <Text style={{ fontFamily: FONT_DISPLAY, fontSize: 22, color: p.foreground }}>
                {lastReadSurah?.nameTransliteration ?? 'Al-Fatiha'}
              </Text>
              <Text style={{ fontFamily: FONT_BODY, fontSize: 12, color: p.muted }}>
                Ayah {lastRead.ayah}
              </Text>
            </View>
            <Text style={{ color: p.gold, fontSize: 20 }}>›</Text>
          </PressableSurface>
        </Reveal>
      </ScrollView>
    </SafeAreaView>
  );
}

function capitalize(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: spacing.lg, paddingBottom: 120 },
  statsRow: { flexDirection: 'row', gap: spacing.sm },
  hero: { padding: spacing.xl, overflow: 'hidden' },
  sectionHeadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  quranCard: {
    padding: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
