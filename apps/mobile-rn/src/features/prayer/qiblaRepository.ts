/** Direct port of apps/web/src/lib/qibla.ts / the Flutter app's QiblaRepository. */
const KAABA_LAT = 21.4225;
const KAABA_LNG = 39.8262;

function toRad(d: number) {
  return (d * Math.PI) / 180;
}
function toDeg(r: number) {
  return (r * 180) / Math.PI;
}

export function qiblaBearing(latitude: number, longitude: number): number {
  const latK = toRad(KAABA_LAT);
  const lngK = toRad(KAABA_LNG);
  const latU = toRad(latitude);
  const dLng = lngK - toRad(longitude);
  const y = Math.sin(dLng);
  const x = Math.cos(latU) * Math.tan(latK) - Math.sin(latU) * Math.cos(dLng);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

export function qiblaDistanceKm(latitude: number, longitude: number): number {
  const r = 6371;
  const dLat = toRad(KAABA_LAT - latitude);
  const dLng = toRad(KAABA_LNG - longitude);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(latitude)) * Math.cos(toRad(KAABA_LAT)) * Math.sin(dLng / 2) ** 2;
  return 2 * r * Math.asin(Math.min(1, Math.sqrt(a)));
}
