import 'package:adhan_dart/adhan_dart.dart';
import 'package:flutter/material.dart';
import 'package:geolocator/geolocator.dart';

import '../../core/storage.dart';
import '../../core/theme.dart';
import '../../shared/widgets/reveal.dart';
import 'prayer_repository.dart';

/// A single named time window. [end] is null for an instant (e.g. Fajr),
/// set for a span (e.g. the Duha window).
class _Timing {
  const _Timing(this.label, this.start, this.end, {this.note});
  final String label;
  final DateTime start;
  final DateTime? end;
  final String? note;
}

/// The fuller set of daily Islamic time windows beyond the 5 obligatory
/// prayers — all derived from the same adhan_dart PrayerTimes/SunnahTimes
/// already used for the Prayer tab, no new astronomical calculation needed.
class DailyTimingsPage extends StatefulWidget {
  const DailyTimingsPage({super.key});

  @override
  State<DailyTimingsPage> createState() => _DailyTimingsPageState();
}

class _DailyTimingsPageState extends State<DailyTimingsPage> {
  String _status = 'locating';
  PrayerResult? _result;

  @override
  void initState() {
    super.initState();
    _locate();
  }

  Future<void> _locate() async {
    try {
      if (!await Geolocator.isLocationServiceEnabled()) {
        setState(() => _status = 'denied');
        return;
      }
      var permission = await Geolocator.checkPermission();
      if (permission == LocationPermission.denied) {
        permission = await Geolocator.requestPermission();
      }
      if (permission == LocationPermission.denied || permission == LocationPermission.deniedForever) {
        setState(() => _status = 'denied');
        return;
      }
      final pos = await Geolocator.getCurrentPosition();
      final storage = await HudaStorage.instance();
      final methodName = storage.getString(HudaStorage.keyMethod) ?? 'muslimWorldLeague';
      final madhabName = storage.getString(HudaStorage.keyMadhab) ?? 'shafi';
      final method = CalculationMethod.values.firstWhere(
        (m) => m.name == methodName,
        orElse: () => CalculationMethod.muslimWorldLeague,
      );
      final madhab = madhabName == 'hanafi' ? Madhab.hanafi : Madhab.shafi;
      setState(() {
        _status = 'granted';
        _result = PrayerRepository.compute(
          latitude: pos.latitude,
          longitude: pos.longitude,
          date: DateTime.now(),
          method: method,
          madhab: madhab,
        );
      });
    } catch (_) {
      setState(() => _status = 'denied');
    }
  }

  List<_Timing> _buildTimings(PrayerResult r) {
    final t = r.times;
    final ishraq = t.sunrise.add(const Duration(minutes: 18));
    final duhaEnd = t.dhuhr.subtract(const Duration(minutes: 15));
    return [
      _Timing('Sehri ends', t.fajr, null, note: 'Same as Fajr'),
      _Timing('Fajr', t.fajr, null),
      _Timing('Sunrise', t.sunrise, null),
      _Timing('Ishraq', ishraq, null, note: 'Commonly observed ~15–20 min after sunrise'),
      _Timing('Duha', ishraq, duhaEnd, note: 'Commonly observed window, ends shortly before Zawal'),
      _Timing('Zawal / Dhuhr', t.dhuhr, null),
      _Timing('Asr', t.asr, null),
      _Timing('Iftar / Maghrib', t.maghrib, null),
      _Timing('Isha', t.isha, null),
      _Timing('Midnight', r.sunnah.middleOfTheNight, null, note: 'Midpoint of the night'),
      _Timing('Tahajjud', r.sunnah.lastThirdOfTheNight, null, note: 'Last third of the night'),
    ];
  }

  String _fmt(DateTime d) {
    final h = d.hour % 12 == 0 ? 12 : d.hour % 12;
    final m = d.minute.toString().padLeft(2, '0');
    final ampm = d.hour < 12 ? 'AM' : 'PM';
    return '$h:$m $ampm';
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: HudaColors.background,
      appBar: AppBar(title: const Text('Daily timings')),
      body: SafeArea(
        child: switch (_status) {
          'locating' => const Center(child: Text('Finding your location…')),
          'denied' => Padding(
              padding: const EdgeInsets.all(24),
              child: Text(
                'Location unavailable. Open the Prayer tab to enter coordinates manually, then come back.',
                style: TextStyle(color: HudaColors.muted),
              ),
            ),
          _ => _result == null
              ? const SizedBox.shrink()
              : ListView.separated(
                  padding: const EdgeInsets.fromLTRB(16, 12, 16, 32),
                  itemCount: _buildTimings(_result!).length,
                  separatorBuilder: (context, index) => const SizedBox(height: 10),
                  itemBuilder: (context, i) {
                    final timing = _buildTimings(_result!)[i];
                    return StaggerItem(index: i, child: _timingCard(timing));
                  },
                ),
        },
      ),
    );
  }

  Widget _timingCard(_Timing timing) {
    final range = timing.end == null
        ? _fmt(timing.start)
        : '${_fmt(timing.start)} – ${_fmt(timing.end!)}';
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: HudaTheme.surface,
      child: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(timing.label, style: const TextStyle(fontWeight: FontWeight.w600)),
                if (timing.note != null) ...[
                  const SizedBox(height: 2),
                  Text(timing.note!, style: TextStyle(color: HudaColors.muted, fontSize: 11)),
                ],
              ],
            ),
          ),
          Text(range,
              style: TextStyle(color: HudaColors.gold, fontWeight: FontWeight.w600, fontSize: 13)),
        ],
      ),
    );
  }
}
