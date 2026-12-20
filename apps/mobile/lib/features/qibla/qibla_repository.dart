import 'dart:math';

/// Direct Dart port of apps/web/src/lib/qibla.ts.
class Qibla {
  static const _kaabaLat = 21.4225;
  static const _kaabaLng = 39.8262;

  static double _toRad(double d) => d * pi / 180;
  static double _toDeg(double r) => r * 180 / pi;

  static double bearing(double latitude, double longitude) {
    final latK = _toRad(_kaabaLat);
    final lngK = _toRad(_kaabaLng);
    final latU = _toRad(latitude);
    final dLng = lngK - _toRad(longitude);
    final y = sin(dLng);
    final x = cos(latU) * tan(latK) - sin(latU) * cos(dLng);
    return (_toDeg(atan2(y, x)) + 360) % 360;
  }

  static double distanceKm(double latitude, double longitude) {
    const r = 6371.0;
    final dLat = _toRad(_kaabaLat - latitude);
    final dLng = _toRad(_kaabaLng - longitude);
    final a = pow(sin(dLat / 2), 2) +
        cos(_toRad(latitude)) * cos(_toRad(_kaabaLat)) * pow(sin(dLng / 2), 2);
    return 2 * r * asin(min(1, sqrt(a)));
  }
}
