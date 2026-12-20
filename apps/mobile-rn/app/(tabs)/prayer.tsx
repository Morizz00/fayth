import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Badge } from '../../src/components/Badge';
import { PatternBackground } from '../../src/components/PatternBackground';
import { Reveal } from '../../src/components/Reveal';
import { ScreenHeader } from '../../src/components/ScreenHeader';
import { SelectField } from '../../src/components/SelectField';
import {
  CalculationMethodName,
  MadhabName,
  PRAYER_METHOD_LABELS,
  PRAYER_ROWS,
  PrayerResult,
  computePrayerTimes,
} from '../../src/features/prayer/prayerRepository';
import { getString, HudaStorageKeys, setString } from '../../src/storage/hudaStorage';
import { spacing } from '../../src/theme/spacing';
import { Surface } from '../../src/theme/Surface';
import { FONT_BODY, FONT_BODY_SEMIBOLD } from '../../src/theme/typography';
import { usePalette } from '../../src/theme/useThemeStore';

type Status = 'locating' | 'granted' | 'denied';

const METHOD_OPTIONS = Object.entries(PRAYER_METHOD_LABELS).map(([value, label]) => ({
  value: value as CalculationMethodName,
  label,
}));
const MADHAB_OPTIONS: Array<{ value: MadhabName; label: string }> = [
  { value: 'shafi', label: 'Shafi' },
  { value: 'hanafi', label: 'Hanafi' },
];

export default function PrayerScreen() {
  const p = usePalette();
  const [status, setStatus] = useState<Status>('locating');
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null);
  const [result, setResult] = useState<PrayerResult | null>(null);
  const [method, setMethod] = useState<CalculationMethodName>('muslimWorldLeague');
  const [madhab, setMadhab] = useState<MadhabName>('shafi');
  const [manualLat, setManualLat] = useState('');
  const [manualLng, setManualLng] = useState('');

  useEffect(() => {
    (async () => {
      const storedMethod = (await getString(HudaStorageKeys.method)) as CalculationMethodName | null;
      const storedMadhab = (await getString(HudaStorageKeys.madhab)) as MadhabName | null;
      if (storedMethod) setMethod(storedMethod);
      if (storedMadhab) setMadhab(storedMadhab);

      try {
        const { status: permission } = await Location.requestForegroundPermissionsAsync();
        if (permission !== 'granted') {
          setStatus('denied');
          return;
        }
        const pos = await Location.getCurrentPositionAsync({});
        setCoords({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
        setStatus('granted');
      } catch {
        setStatus('denied');
      }
    })();
  }, []);

  useEffect(() => {
    if (!coords) return;
    setResult(
      computePrayerTimes({ ...coords, date: new Date(), method, madhab })
    );
  }, [coords, method, madhab]);

  const onSetMethod = async (m: CalculationMethodName) => {
    setMethod(m);
    await setString(HudaStorageKeys.method, m);
  };
  const onSetMadhab = async (m: MadhabName) => {
    setMadhab(m);
    await setString(HudaStorageKeys.madhab, m);
  };
  const useManualLocation = () => {
    const lat = parseFloat(manualLat);
    const lng = parseFloat(manualLng);
    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      setCoords({ latitude: lat, longitude: lng });
      setStatus('granted');
    }
  };

  const next = result ? result.times.nextPrayer(new Date()) : null;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: p.background }]} edges={['top']}>
      <PatternBackground />
      <ScreenHeader title="Prayer times" subtitle={new Date().toLocaleDateString()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Reveal>
        {status === 'locating' && (
          <Text style={{ color: p.muted, marginBottom: 16 }}>Finding your location…</Text>
        )}

        {status === 'denied' && !coords && (
          <Surface style={styles.manualForm}>
            <Text style={{ color: p.muted, marginBottom: 10 }}>
              Location wasn&apos;t available. Enter coordinates manually.
            </Text>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TextInput
                value={manualLat}
                onChangeText={setManualLat}
                placeholder="Latitude"
                placeholderTextColor={p.muted}
                keyboardType="numeric"
                style={[styles.input, { borderColor: p.stroke, color: p.foreground }]}
              />
              <TextInput
                value={manualLng}
                onChangeText={setManualLng}
                placeholder="Longitude"
                placeholderTextColor={p.muted}
                keyboardType="numeric"
                style={[styles.input, { borderColor: p.stroke, color: p.foreground }]}
              />
            </View>
            <Text
              onPress={useManualLocation}
              style={{ color: p.accentFg, backgroundColor: p.accent, textAlign: 'center', padding: 12, borderRadius: 14, marginTop: 10, fontFamily: FONT_BODY_SEMIBOLD }}
            >
              Use these coordinates
            </Text>
          </Surface>
        )}

        {coords && (
          <View style={{ flexDirection: 'row', gap: 10, marginBottom: 16 }}>
            <View style={{ flex: 2 }}>
              <SelectField label="Method" value={method} options={METHOD_OPTIONS} onChange={onSetMethod} />
            </View>
            <View style={{ flex: 1 }}>
              <SelectField label="Madhab" value={madhab} options={MADHAB_OPTIONS} onChange={onSetMadhab} />
            </View>
          </View>
        )}

        {result && (
          <Surface style={{ overflow: 'hidden' }}>
            {PRAYER_ROWS.map(({ key, label }, i) => (
              <Row
                key={key}
                label={label}
                time={result.times.timeForPrayer(key as any)}
                highlighted={next === key}
                isLast={false}
              />
            ))}
            <Row label="Midnight" time={result.sunnah.middleOfTheNight} isLast={false} />
            <Row label="Last third of the night" time={result.sunnah.lastThirdOfTheNight} isLast />
          </Surface>
        )}
        </Reveal>
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({
  label,
  time,
  highlighted,
  isLast,
}: {
  label: string;
  time: Date | null;
  highlighted?: boolean;
  isLast: boolean;
}) {
  const p = usePalette();
  return (
    <View
      style={[
        styles.row,
        {
          backgroundColor: highlighted ? p.soft : undefined,
          borderBottomColor: p.stroke,
          borderBottomWidth: isLast ? 0 : 1,
        },
      ]}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Text style={{ fontFamily: FONT_BODY_SEMIBOLD, color: p.foreground }}>{label}</Text>
        {highlighted && <Badge>Next</Badge>}
      </View>
      <Text style={{ fontFamily: FONT_BODY, color: p.muted }}>
        {time
          ? time.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })
          : '—'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: spacing.lg, paddingTop: spacing.sm, paddingBottom: 96 },
  manualForm: { padding: 16, marginBottom: 16 },
  input: { flex: 1, borderWidth: 1, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
});
