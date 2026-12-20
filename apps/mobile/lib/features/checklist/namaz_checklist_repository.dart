import '../../core/storage.dart';

/// The five obligatory prayers, in order — this is deliberately just these
/// five (not sunnah/nafl), matching what a "namaz checklist" means.
const List<(String key, String label)> kNamazPrayers = [
  ('fajr', 'Fajr'),
  ('dhuhr', 'Dhuhr'),
  ('asr', 'Asr'),
  ('maghrib', 'Maghrib'),
  ('isha', 'Isha'),
];

/// Per-day prayer completion, stored as a comma-joined set of prayer keys
/// under `HudaStorage.prayerLogKey(date)`. Nothing here is synced or sent
/// anywhere — same on-device-only posture as the rest of the app.
class NamazChecklistRepository {
  static Future<Set<String>> forDate(DateTime date) async {
    final storage = await HudaStorage.instance();
    final raw = storage.getString(HudaStorage.prayerLogKey(date)) ?? '';
    return raw.isEmpty ? <String>{} : raw.split(',').toSet();
  }

  static Future<void> saveForDate(DateTime date, Set<String> done) async {
    final storage = await HudaStorage.instance();
    await storage.setString(HudaStorage.prayerLogKey(date), done.join(','));
  }

  /// Completion fraction (0..1) for each of the last [days] calendar days,
  /// most recent last — used for the small weekly summary strip.
  static Future<List<double>> recentCompletion({int days = 7}) async {
    final storage = await HudaStorage.instance();
    final now = DateTime.now();
    final out = <double>[];
    for (var i = days - 1; i >= 0; i--) {
      final date = now.subtract(Duration(days: i));
      final raw = storage.getString(HudaStorage.prayerLogKey(date)) ?? '';
      final count = raw.isEmpty ? 0 : raw.split(',').length;
      out.add(count / kNamazPrayers.length);
    }
    return out;
  }
}
