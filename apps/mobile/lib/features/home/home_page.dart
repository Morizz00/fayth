import 'package:adhan_dart/adhan_dart.dart';
import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';
import 'package:geolocator/geolocator.dart';
import 'package:hijri/hijri_calendar.dart';

import '../../core/storage.dart';
import '../../core/theme.dart';
import '../../shared/widgets/ember_fog.dart';
import '../../shared/widgets/reveal.dart';
import '../../shared/widgets/section_header.dart';
import '../../shared/widgets/surface_card.dart';
import '../checklist/namaz_checklist_card.dart';
import '../prayer/prayer_repository.dart';
import '../quran/quran_page_route.dart';

class HomePage extends StatefulWidget {
  const HomePage({super.key});

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  String _locationStatus = 'locating';
  PrayerResult? _prayer;

  @override
  void initState() {
    super.initState();
    _locate();
  }

  Future<void> _locate() async {
    try {
      if (!await Geolocator.isLocationServiceEnabled()) {
        setState(() => _locationStatus = 'denied');
        return;
      }
      var permission = await Geolocator.checkPermission();
      if (permission == LocationPermission.denied) {
        permission = await Geolocator.requestPermission();
      }
      if (permission == LocationPermission.denied || permission == LocationPermission.deniedForever) {
        setState(() => _locationStatus = 'denied');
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
        _locationStatus = 'granted';
        _prayer = PrayerRepository.compute(
          latitude: pos.latitude,
          longitude: pos.longitude,
          date: DateTime.now(),
          method: method,
          madhab: madhab,
        );
      });
    } catch (_) {
      setState(() => _locationStatus = 'denied');
    }
  }

  @override
  Widget build(BuildContext context) {
    final now = DateTime.now();
    final hijri = HijriCalendar.fromDate(now);
    final hour = now.hour;
    final greeting = hour < 12 ? 'Good morning' : (hour < 18 ? 'Good afternoon' : 'Good evening');

    return SafeArea(
      child: ListView(
        padding: const EdgeInsets.fromLTRB(16, 16, 16, 96),
        children: [
          Reveal(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(greeting.toUpperCase(),
                    style: TextStyle(fontSize: 11, letterSpacing: 2, color: HudaColors.gold)),
                const SizedBox(height: 6),
                Text('HUDA', style: HudaTheme.display(size: 40)),
                Text('هُدًى', style: HudaTheme.arabic(size: 26).copyWith(color: HudaColors.gold)),
                const SizedBox(height: 4),
                Text('${hijri.hDay} ${hijri.getLongMonthName()} ${hijri.hYear}',
                    style: TextStyle(color: HudaColors.muted, fontSize: 13)),
              ],
            ),
          ),
          const SizedBox(height: 20),
          Reveal(delay: 80.ms, child: _nextPrayerHero()),
          const SizedBox(height: 16),
          Reveal(delay: 140.ms, child: const NamazChecklistCard()),
          const SizedBox(height: 24),
          Reveal(
            delay: 200.ms,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                SectionHeader(title: "Today's Quran", subtitle: 'A quiet place to continue'),
                const SizedBox(height: 10),
                SurfaceCard(
                  onTap: () => Navigator.of(context).push(surahRoute(1)),
                  child: Row(
                    children: [
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text('CONTINUE READING',
                                style: TextStyle(fontSize: 10, letterSpacing: 1.5, color: HudaColors.gold)),
                            const SizedBox(height: 4),
                            Text('Al-Fatiha', style: HudaTheme.display(size: 22)),
                          ],
                        ),
                      ),
                      Icon(Icons.chevron_right, color: HudaColors.gold),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _nextPrayerHero() {
    return Container(
      padding: const EdgeInsets.all(20),
      decoration: HudaTheme.heroSurface,
      child: Stack(
        children: [
          Positioned.fill(
            child: ClipRRect(
              borderRadius: BorderRadius.circular(24),
              child: EmberFog(colors: [HudaColors.gold, HudaColors.accent, HudaColors.gold]),
            ),
          ),
          _heroContent(),
        ],
      ),
    );
  }

  Widget _heroContent() {
    final eyebrowStyle = TextStyle(fontSize: 11, letterSpacing: 2, color: HudaColors.gold);
    if (_locationStatus == 'locating') {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('FINDING LOCATION', style: eyebrowStyle),
          const SizedBox(height: 8),
          Text('Next prayer',
              style: TextStyle(color: HudaColors.heroFg, fontSize: 28, fontWeight: FontWeight.w600)),
        ],
      );
    }
    if (_locationStatus == 'denied' || _prayer == null) {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('PRAYER TIMES', style: eyebrowStyle),
          const SizedBox(height: 8),
          Text('Set your location',
              style: TextStyle(color: HudaColors.heroFg, fontSize: 26, fontWeight: FontWeight.w600)),
          const SizedBox(height: 8),
          const Text('Allow location access on the Prayer tab.',
              style: TextStyle(color: Color(0xB3F6ECD6), fontSize: 13)),
        ],
      );
    }
    final now = DateTime.now();
    final next = _prayer!.next(now);
    final nextTime = _prayer!.nextTime(now);
    final remaining = nextTime?.difference(now);
    final label = next.displayName == 'Fajr' && (next == Prayer.fajrAfter)
        ? 'Fajr'
        : next.displayName;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text('NEXT PRAYER', style: eyebrowStyle),
        const SizedBox(height: 8),
        Text(label,
            style: TextStyle(color: HudaColors.heroFg, fontSize: 34, fontWeight: FontWeight.w600)),
        if (remaining != null) ...[
          const SizedBox(height: 6),
          Text(_formatDuration(remaining),
              style: TextStyle(
                  color: HudaColors.gold, fontSize: 24, fontFeatures: const [FontFeature.tabularFigures()])),
        ],
      ],
    );
  }

  String _formatDuration(Duration d) {
    if (d.isNegative) return '00:00:00';
    final h = d.inHours.toString().padLeft(2, '0');
    final m = (d.inMinutes % 60).toString().padLeft(2, '0');
    final s = (d.inSeconds % 60).toString().padLeft(2, '0');
    return '$h:$m:$s';
  }
}
