import { Stack } from 'expo-router';
import * as Location from 'expo-location';
import { Magnetometer } from 'expo-sensors';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { qiblaBearing, qiblaDistanceKm } from '../src/features/prayer/qiblaRepository';
import { withAlpha } from '../src/theme/color';
import { FONT_BODY, FONT_DISPLAY } from '../src/theme/typography';
import { usePalette } from '../src/theme/useThemeStore';

type Status = 'locating' | 'granted' | 'denied';

function headingFromMagnetometer({ x, y }: { x: number; y: number }) {
  let angle = Math.atan2(y, x) * (180 / Math.PI);
  angle = angle + 90;
  if (angle < 0) angle += 360;
  return angle;
}

export default function QiblaScreen() {
  const p = usePalette();
  const [status, setStatus] = useState<Status>('locating');
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null);
  const [heading, setHeading] = useState<number | null>(null);

  useEffect(() => {
    (async () => {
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

    const sub = Magnetometer.addListener((data) => setHeading(headingFromMagnetometer(data)));
    Magnetometer.setUpdateInterval(200);
    return () => sub.remove();
  }, []);

  const bearing = coords ? qiblaBearing(coords.latitude, coords.longitude) : null;
  const distance = coords ? qiblaDistanceKm(coords.latitude, coords.longitude) : null;
  const needle = bearing === null ? 0 : bearing - (heading ?? 0);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: p.background }]}>
      <Stack.Screen options={{ title: 'Qibla', headerShown: true }} />
      <View style={styles.header}>
        <Text style={{ fontFamily: FONT_DISPLAY, fontSize: 32, color: p.foreground }}>Qibla</Text>
        <Text style={{ fontFamily: FONT_BODY, fontSize: 13, color: p.muted }}>
          Calculated on this device. No network required.
        </Text>
      </View>

      {status === 'locating' && (
        <Text style={{ color: p.muted, textAlign: 'center', marginTop: 40 }}>
          Finding your location…
        </Text>
      )}
      {status === 'denied' && (
        <Text style={{ color: p.muted, textAlign: 'center', marginTop: 24, paddingHorizontal: 24 }}>
          Location unavailable. Enable location services to find Qibla.
        </Text>
      )}

      {bearing !== null && (
        <View style={styles.compassWrap}>
          <View style={[styles.ring, { borderColor: withAlpha(p.gold, 0.35) }]}>
            <Text style={[styles.north, { color: p.gold }]}>N</Text>
            <View style={[styles.needleTrack, { transform: [{ rotate: `${needle}deg` }] }]}>
              <View style={[styles.needle, { backgroundColor: p.gold }]} />
            </View>
          </View>

          <Text style={{ fontSize: 28, fontWeight: '600', color: p.foreground, marginTop: 16 }}>
            {Math.round(bearing)}°
          </Text>
          {distance !== null && (
            <Text style={{ color: p.muted, fontSize: 13 }}>{Math.round(distance)} km to the Kaaba</Text>
          )}
          <Text style={{ color: p.muted, fontSize: 11, textAlign: 'center', marginTop: 8, paddingHorizontal: 24 }}>
            {heading === null
              ? 'Compass heading unavailable — the mark shows true bearing from north.'
              : 'Needle follows device heading relative to Qibla.'}
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 16 },
  compassWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 60 },
  ring: {
    width: 240,
    height: 240,
    borderRadius: 120,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  north: { position: 'absolute', top: 12, fontSize: 12 },
  needleTrack: { width: 4, height: 110, alignItems: 'center' },
  needle: { width: 4, height: 110, borderRadius: 4 },
});
