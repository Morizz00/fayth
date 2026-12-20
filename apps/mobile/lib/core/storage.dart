import 'package:shared_preferences/shared_preferences.dart';

/// Thin wrapper over SharedPreferences, mirrors apps/web/src/lib/storage.ts.
/// Everything here stays on the device — there is no backend sync yet.
class HudaStorage {
  HudaStorage._(this._prefs);
  final SharedPreferences _prefs;

  static HudaStorage? _instance;

  static Future<HudaStorage> instance() async {
    _instance ??= HudaStorage._(await SharedPreferences.getInstance());
    return _instance!;
  }

  static const keyMethod = 'huda.method';
  static const keyMadhab = 'huda.madhab';
  static const keyLastSurah = 'huda.lastSurah';
  static const keyDhikrCount = 'huda.dhikrCount';
  static const keyDhikrTarget = 'huda.dhikrTarget';
  static const keyBookmarks = 'huda.bookmarks';
  static const keyKiswahEra = 'huda.kiswahEra';

  /// Per-day key for the namaz checklist, e.g. "huda.prayerLog.2026-10-05".
  static String prayerLogKey(DateTime date) {
    final d = '${date.year}-${date.month.toString().padLeft(2, '0')}-${date.day.toString().padLeft(2, '0')}';
    return 'huda.prayerLog.$d';
  }

  String? getString(String key) => _prefs.getString(key);
  int? getInt(String key) => _prefs.getInt(key);
  List<String> getStringList(String key) => _prefs.getStringList(key) ?? const [];
  bool? getBool(String key) => _prefs.getBool(key);

  Future<void> setString(String key, String value) => _prefs.setString(key, value);
  Future<void> setInt(String key, int value) => _prefs.setInt(key, value);
  Future<void> setStringList(String key, List<String> value) => _prefs.setStringList(key, value);
  Future<void> setBool(String key, bool value) => _prefs.setBool(key, value);
}
