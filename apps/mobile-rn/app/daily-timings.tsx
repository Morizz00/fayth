import { Stack } from 'expo-router';
import { FlatList, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { StaggerItem } from '../src/components/Reveal';
import { usePrayerTimes } from '../src/features/prayer/usePrayerTimes';
import { Surface } from '../src/theme/Surface';
import { FONT_BODY, FONT_BODY_SEMIBOLD, FONT_DISPLAY } from '../src/theme/typography';
import { usePalette } from '../src/theme/useThemeStore';

interface Timing {
  label: string;
  start: Date;
  end?: Date;
  note?: string;
}

function fmt(d: Date) {
  return d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
}

export default function DailyTimingsScreen() {
  const p = usePalette();
  const { status, result } = usePrayerTimes();

  const timings: Timing[] = result
    ? (() => {
        const t = result.times;
        const ishraq = new Date(t.sunrise.getTime() + 18 * 60 * 1000);
        const duhaEnd = new Date(t.dhuhr.getTime() - 15 * 60 * 1000);
        return [
          { label: 'Sehri ends', start: t.fajr, note: 'Same as Fajr' },
          { label: 'Fajr', start: t.fajr },
          { label: 'Sunrise', start: t.sunrise },
          { label: 'Ishraq', start: ishraq, note: 'Commonly observed ~15–20 min after sunrise' },
          {
            label: 'Duha',
            start: ishraq,
            end: duhaEnd,
            note: 'Commonly observed window, ends shortly before Zawal',
          },
          { label: 'Zawal / Dhuhr', start: t.dhuhr },
          { label: 'Asr', start: t.asr },
          { label: 'Iftar / Maghrib', start: t.maghrib },
          { label: 'Isha', start: t.isha },
          { label: 'Midnight', start: result.sunnah.middleOfTheNight, note: 'Midpoint of the night' },
          {
            label: 'Tahajjud',
            start: result.sunnah.lastThirdOfTheNight,
            note: 'Last third of the night',
          },
        ];
      })()
    : [];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: p.background }}>
      <Stack.Screen options={{ title: 'Daily timings', headerShown: true }} />
      {status === 'locating' && (
        <Text style={{ color: p.muted, textAlign: 'center', marginTop: 40 }}>
          Finding your location…
        </Text>
      )}
      {status === 'denied' && (
        <Text style={{ color: p.muted, textAlign: 'center', marginTop: 24, paddingHorizontal: 24 }}>
          Location unavailable. Open the Prayer tab to enter coordinates manually, then come back.
        </Text>
      )}
      {status === 'granted' && (
        <FlatList
          data={timings}
          keyExtractor={(t) => t.label}
          contentContainerStyle={{ padding: 16, paddingBottom: 48 }}
          ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
          renderItem={({ item, index }) => (
            <StaggerItem index={index}>
              <Surface style={{ padding: 14, flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: FONT_BODY_SEMIBOLD, color: p.foreground }}>
                    {item.label}
                  </Text>
                  {item.note && (
                    <Text style={{ fontFamily: FONT_BODY, fontSize: 11, color: p.muted }}>
                      {item.note}
                    </Text>
                  )}
                </View>
                <Text style={{ fontFamily: FONT_BODY_SEMIBOLD, color: p.gold, fontSize: 13 }}>
                  {item.end ? `${fmt(item.start)} – ${fmt(item.end)}` : fmt(item.start)}
                </Text>
              </Surface>
            </StaggerItem>
          )}
        />
      )}
    </SafeAreaView>
  );
}
