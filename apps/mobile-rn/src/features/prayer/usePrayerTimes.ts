import * as Location from 'expo-location';
import { useEffect, useState } from 'react';

import { getString, HudaStorageKeys } from '../../storage/hudaStorage';
import {
  CalculationMethodName,
  MadhabName,
  PrayerResult,
  computePrayerTimes,
} from './prayerRepository';

export type LocationStatus = 'locating' | 'granted' | 'denied';

/** Geolocation + stored method/madhab -> computed prayer times for today.
 * Shared by Home (next-prayer hero) and the Prayer/Daily-timings screens —
 * port of the geolocation flow duplicated across the Flutter app's
 * home_page.dart, prayer_page.dart, and daily_timings_page.dart. */
export function usePrayerTimes() {
  const [status, setStatus] = useState<LocationStatus>('locating');
  const [result, setResult] = useState<PrayerResult | null>(null);
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const { status: permission } = await Location.requestForegroundPermissionsAsync();
        if (permission !== 'granted') {
          if (!cancelled) setStatus('denied');
          return;
        }
        const pos = await Location.getCurrentPositionAsync({});
        const methodName = ((await getString(HudaStorageKeys.method)) ??
          'muslimWorldLeague') as CalculationMethodName;
        const madhabName = ((await getString(HudaStorageKeys.madhab)) ?? 'shafi') as MadhabName;

        if (cancelled) return;
        setCoords({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
        setResult(
          computePrayerTimes({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
            date: new Date(),
            method: methodName,
            madhab: madhabName,
          })
        );
        setStatus('granted');
      } catch {
        if (!cancelled) setStatus('denied');
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return { status, result, coords };
}
