import 'dart:async';

import 'package:adhan_dart/adhan_dart.dart';
import 'package:flutter/material.dart';
import 'package:geolocator/geolocator.dart';

import '../../core/storage.dart';
import '../../core/theme.dart';
import 'prayer_repository.dart';

class PrayerPage extends StatefulWidget {
  const PrayerPage({super.key});

  @override
  State<PrayerPage> createState() => _PrayerPageState();
}

class _PrayerPageState extends State<PrayerPage> {
  String _status = 'locating';
  Position? _position;
  PrayerResult? _result;
  CalculationMethod _method = CalculationMethod.muslimWorldLeague;
  Madhab _madhab = Madhab.shafi;
  Timer? _ticker;

  @override
  void initState() {
    super.initState();
    _init();
    _ticker = Timer.periodic(const Duration(seconds: 30), (_) => _recompute());
  }

  @override
  void dispose() {
    _ticker?.cancel();
    super.dispose();
  }

  Future<void> _init() async {
    final storage = await HudaStorage.instance();
    final storedMethod = storage.getString(HudaStorage.keyMethod);
    final storedMadhab = storage.getString(HudaStorage.keyMadhab);
    if (storedMethod != null) {
      _method = CalculationMethod.values.firstWhere(
        (m) => m.name == storedMethod,
        orElse: () => CalculationMethod.muslimWorldLeague,
      );
    }
    if (storedMadhab == 'hanafi') _madhab = Madhab.hanafi;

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
      setState(() {
        _position = pos;
        _status = 'granted';
      });
      _recompute();
    } catch (_) {
      setState(() => _status = 'denied');
    }
  }

  void _recompute() {
    final pos = _position;
    if (pos == null) return;
    setState(() {
      _result = PrayerRepository.compute(
        latitude: pos.latitude,
        longitude: pos.longitude,
        date: DateTime.now(),
        method: _method,
        madhab: _madhab,
      );
    });
  }

  Future<void> _useManualLocation(double lat, double lng) async {
    setState(() {
      _position = Position(
        latitude: lat,
        longitude: lng,
        timestamp: DateTime.now(),
        accuracy: 0,
        altitude: 0,
        altitudeAccuracy: 0,
        heading: 0,
        headingAccuracy: 0,
        speed: 0,
        speedAccuracy: 0,
      );
      _status = 'granted';
    });
    _recompute();
  }

  Future<void> _setMethod(CalculationMethod m) async {
    setState(() => _method = m);
    (await HudaStorage.instance()).setString(HudaStorage.keyMethod, m.name);
    _recompute();
  }

  Future<void> _setMadhab(Madhab m) async {
    setState(() => _madhab = m);
    (await HudaStorage.instance()).setString(HudaStorage.keyMadhab, m == Madhab.hanafi ? 'hanafi' : 'shafi');
    _recompute();
  }

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: ListView(
        padding: const EdgeInsets.fromLTRB(16, 16, 16, 96),
        children: [
          Text('Prayer times', style: HudaTheme.display(size: 32)),
          const SizedBox(height: 4),
          Text(_now(), style: TextStyle(color: HudaColors.muted, fontSize: 13)),
          const SizedBox(height: 16),
          if (_status == 'locating') Text('Finding your location…', style: TextStyle(color: HudaColors.muted)),
          if (_status == 'denied' && _position == null) _ManualLocationForm(onSubmit: _useManualLocation),
          if (_position != null) ...[
            Row(
              children: [
                Expanded(flex: 2, child: _methodDropdown()),
                const SizedBox(width: 10),
                Expanded(child: _madhabDropdown()),
              ],
            ),
            const SizedBox(height: 16),
          ],
          if (_result != null) _prayerList(_result!),
        ],
      ),
    );
  }

  String _now() {
    final n = DateTime.now();
    return '${n.day}/${n.month}/${n.year}';
  }

  Widget _methodDropdown() {
    return DropdownButtonFormField<CalculationMethod>(
      initialValue: _method,
      decoration: InputDecoration(
        isDense: true,
        border: OutlineInputBorder(borderSide: BorderSide(color: HudaColors.stroke)),
      ),
      items: [
        for (final e in kPrayerMethodLabels.entries)
          DropdownMenuItem(value: e.key, child: Text(e.value, overflow: TextOverflow.ellipsis)),
      ],
      onChanged: (m) => m == null ? null : _setMethod(m),
    );
  }

  Widget _madhabDropdown() {
    return DropdownButtonFormField<Madhab>(
      initialValue: _madhab,
      decoration: InputDecoration(
        isDense: true,
        border: OutlineInputBorder(borderSide: BorderSide(color: HudaColors.stroke)),
      ),
      items: const [
        DropdownMenuItem(value: Madhab.shafi, child: Text('Shafi')),
        DropdownMenuItem(value: Madhab.hanafi, child: Text('Hanafi')),
      ],
      onChanged: (m) => m == null ? null : _setMadhab(m),
    );
  }

  Widget _prayerList(PrayerResult result) {
    final now = DateTime.now();
    final next = result.next(now);
    return Builder(
      builder: (context) => Container(
        decoration: HudaTheme.surface,
        clipBehavior: Clip.antiAlias,
        child: Column(
          children: [
            for (final (prayer, label) in kPrayerRows)
              _row(context, label, result.times.timeForPrayer(prayer), highlighted: prayer == next),
            _row(context, 'Midnight', result.sunnah.middleOfTheNight),
            _row(context, 'Last third of the night', result.sunnah.lastThirdOfTheNight, isLast: true),
          ],
        ),
      ),
    );
  }

  Widget _row(BuildContext context, String label, DateTime time,
      {bool highlighted = false, bool isLast = false}) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
      decoration: BoxDecoration(
        color: highlighted ? HudaColors.soft : null,
        border: isLast ? null : Border(bottom: BorderSide(color: HudaColors.stroke)),
      ),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: const TextStyle(fontWeight: FontWeight.w500)),
          Text(TimeOfDay.fromDateTime(time).format(context),
              style: TextStyle(color: HudaColors.muted)),
        ],
      ),
    );
  }
}

class _ManualLocationForm extends StatefulWidget {
  const _ManualLocationForm({required this.onSubmit});
  final void Function(double lat, double lng) onSubmit;

  @override
  State<_ManualLocationForm> createState() => _ManualLocationFormState();
}

class _ManualLocationFormState extends State<_ManualLocationForm> {
  final _lat = TextEditingController();
  final _lng = TextEditingController();

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: HudaTheme.surface,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text('Location wasn\'t available. Enter coordinates manually.',
              style: TextStyle(color: HudaColors.muted)),
          const SizedBox(height: 10),
          Row(
            children: [
              Expanded(
                child: TextField(
                  controller: _lat,
                  keyboardType: const TextInputType.numberWithOptions(decimal: true, signed: true),
                  decoration: const InputDecoration(labelText: 'Latitude', isDense: true),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: TextField(
                  controller: _lng,
                  keyboardType: const TextInputType.numberWithOptions(decimal: true, signed: true),
                  decoration: const InputDecoration(labelText: 'Longitude', isDense: true),
                ),
              ),
            ],
          ),
          const SizedBox(height: 10),
          FilledButton(
            onPressed: () {
              final lat = double.tryParse(_lat.text);
              final lng = double.tryParse(_lng.text);
              if (lat != null && lng != null) widget.onSubmit(lat, lng);
            },
            child: const Text('Use these coordinates'),
          ),
        ],
      ),
    );
  }
}
