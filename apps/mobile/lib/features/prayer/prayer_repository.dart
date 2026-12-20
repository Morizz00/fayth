import 'package:adhan_dart/adhan_dart.dart';

/// Direct Dart port of apps/web/src/lib/prayer.ts — same method list,
/// same shafi/hanafi choice, same nextPrayer/time-remaining logic.
class PrayerResult {
  PrayerResult(this.times, this.sunnah);
  final PrayerTimes times;
  final SunnahTimes sunnah;

  Prayer next(DateTime now) => times.nextPrayer(date: now);
  DateTime? nextTime(DateTime now) {
    final n = next(now);
    if (n == Prayer.ishaBefore || n == Prayer.fajrAfter) return null;
    return times.timeForPrayer(n);
  }
}

const kPrayerMethodLabels = <CalculationMethod, String>{
  CalculationMethod.muslimWorldLeague: 'Muslim World League',
  CalculationMethod.egyptian: 'Egyptian General Authority',
  CalculationMethod.karachi: 'University of Islamic Sciences, Karachi',
  CalculationMethod.ummAlQura: 'Umm Al-Qura University, Makkah',
  CalculationMethod.dubai: 'Dubai',
  CalculationMethod.moonsightingCommittee: 'Moonsighting Committee',
  CalculationMethod.northAmerica: 'ISNA (North America)',
  CalculationMethod.kuwait: 'Kuwait',
  CalculationMethod.qatar: 'Qatar',
  CalculationMethod.singapore: 'Singapore',
  CalculationMethod.tehran: 'Tehran',
  CalculationMethod.turkiye: 'Turkey',
};

const kPrayerRows = <(Prayer, String)>[
  (Prayer.fajr, 'Fajr'),
  (Prayer.sunrise, 'Sunrise'),
  (Prayer.dhuhr, 'Dhuhr'),
  (Prayer.asr, 'Asr'),
  (Prayer.maghrib, 'Maghrib'),
  (Prayer.isha, 'Isha'),
];

class PrayerRepository {
  static PrayerResult compute({
    required double latitude,
    required double longitude,
    required DateTime date,
    required CalculationMethod method,
    required Madhab madhab,
  }) {
    final coordinates = Coordinates(latitude, longitude);
    final params = _paramsFor(method);
    params.madhab = madhab;
    final times = PrayerTimes(date: date, coordinates: coordinates, calculationParameters: params);
    return PrayerResult(times, SunnahTimes(times));
  }

  static CalculationParameters _paramsFor(CalculationMethod method) {
    switch (method) {
      case CalculationMethod.algerian:
        return CalculationMethodParameters.algerian();
      case CalculationMethod.dubai:
        return CalculationMethodParameters.dubai();
      case CalculationMethod.egyptian:
        return CalculationMethodParameters.egyptian();
      case CalculationMethod.france:
        return CalculationMethodParameters.france();
      case CalculationMethod.gulfRegion:
        return CalculationMethodParameters.gulfRegion();
      case CalculationMethod.indonesian:
        return CalculationMethodParameters.indonesian();
      case CalculationMethod.jafari:
        return CalculationMethodParameters.jafari();
      case CalculationMethod.jordan:
        return CalculationMethodParameters.jordan();
      case CalculationMethod.karachi:
        return CalculationMethodParameters.karachi();
      case CalculationMethod.kuwait:
        return CalculationMethodParameters.kuwait();
      case CalculationMethod.moonsightingCommittee:
        return CalculationMethodParameters.moonsightingCommittee();
      case CalculationMethod.morocco:
        return CalculationMethodParameters.morocco();
      case CalculationMethod.muslimWorldLeague:
        return CalculationMethodParameters.muslimWorldLeague();
      case CalculationMethod.northAmerica:
        return CalculationMethodParameters.northAmerica();
      case CalculationMethod.other:
        return CalculationMethodParameters.other();
      case CalculationMethod.portugal:
        return CalculationMethodParameters.portugal();
      case CalculationMethod.qatar:
        return CalculationMethodParameters.qatar();
      case CalculationMethod.russia:
        return CalculationMethodParameters.russia();
      case CalculationMethod.singapore:
        return CalculationMethodParameters.singapore();
      case CalculationMethod.tehran:
        return CalculationMethodParameters.tehran();
      case CalculationMethod.tunisia:
        return CalculationMethodParameters.tunisia();
      case CalculationMethod.turkiye:
        return CalculationMethodParameters.turkiye();
      case CalculationMethod.ummAlQura:
        return CalculationMethodParameters.ummAlQura();
    }
  }
}
