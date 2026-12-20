import 'dart:async';
import 'dart:math';

import 'package:flutter/material.dart';
import 'package:flutter_compass/flutter_compass.dart';
import 'package:geolocator/geolocator.dart';

import '../../core/theme.dart';
import 'qibla_repository.dart';

class QiblaPage extends StatefulWidget {
  const QiblaPage({super.key});

  @override
  State<QiblaPage> createState() => _QiblaPageState();
}

class _QiblaPageState extends State<QiblaPage> {
  String _status = 'locating';
  Position? _position;
  double? _heading;
  StreamSubscription<CompassEvent>? _sub;

  @override
  void initState() {
    super.initState();
    _locate();
    _sub = FlutterCompass.events?.listen((e) {
      if (mounted && e.heading != null) setState(() => _heading = e.heading);
    });
  }

  @override
  void dispose() {
    _sub?.cancel();
    super.dispose();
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
      setState(() {
        _position = pos;
        _status = 'granted';
      });
    } catch (_) {
      setState(() => _status = 'denied');
    }
  }

  @override
  Widget build(BuildContext context) {
    final pos = _position;
    final bearing = pos == null ? null : Qibla.bearing(pos.latitude, pos.longitude);
    final distance = pos == null ? null : Qibla.distanceKm(pos.latitude, pos.longitude);
    final needle = bearing == null ? 0.0 : bearing - (_heading ?? 0);

    return SafeArea(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Qibla', style: HudaTheme.display(size: 32)),
            Text('Calculated on this device. No network required.',
                style: TextStyle(color: HudaColors.muted, fontSize: 13)),
            const SizedBox(height: 24),
            if (_status == 'locating')
              Center(child: Padding(
                padding: const EdgeInsets.only(top: 40),
                child: Text('Finding your location…', style: TextStyle(color: HudaColors.muted)),
              )),
            if (_status == 'denied')
              Padding(
                padding: const EdgeInsets.only(top: 24),
                child: Text('Location unavailable. Enable location services to find Qibla.',
                    style: TextStyle(color: HudaColors.muted)),
              ),
            if (bearing != null) ...[
              Expanded(
                child: Center(
                  child: SizedBox(
                    width: 240,
                    height: 240,
                    child: Stack(
                      alignment: Alignment.center,
                      children: [
                        Container(
                          decoration: BoxDecoration(
                            shape: BoxShape.circle,
                            border: Border.all(color: HudaColors.gold.withValues(alpha: 0.35)),
                          ),
                        ),
                        Positioned(
                          top: 12,
                          child: Text('N', style: TextStyle(color: HudaColors.gold, fontSize: 12)),
                        ),
                        Transform.rotate(
                          angle: needle * pi / 180,
                          child: Container(
                            width: 4,
                            height: 110,
                            alignment: Alignment.topCenter,
                            child: Container(
                              width: 4,
                              height: 110,
                              decoration: BoxDecoration(
                                color: HudaColors.gold,
                                borderRadius: BorderRadius.circular(4),
                              ),
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
              Center(
                child: Column(
                  children: [
                    Text('${bearing.round()}°',
                        style: const TextStyle(fontSize: 28, fontWeight: FontWeight.w600)),
                    if (distance != null)
                      Text('${distance.round()} km to the Kaaba',
                          style: TextStyle(color: HudaColors.muted, fontSize: 13)),
                    const SizedBox(height: 8),
                    Text(
                      _heading == null
                          ? 'Compass heading unavailable — the mark shows true bearing from north.'
                          : 'Needle follows device heading relative to Qibla.',
                      textAlign: TextAlign.center,
                      style: TextStyle(color: HudaColors.muted, fontSize: 11),
                    ),
                  ],
                ),
              ),
            ],
          ],
        ),
      ),
    );
  }
}
