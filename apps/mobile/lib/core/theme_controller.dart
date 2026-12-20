import 'package:flutter/foundation.dart';

import 'storage.dart';
import 'theme.dart';

/// Holds the active Kiswah era, persists it, and notifies the app root so
/// the whole tree rebuilds (picking up the new HudaColors values) on change.
class ThemeController extends ChangeNotifier {
  KiswahEra _era = KiswahEra.modern;
  KiswahEra get era => _era;

  Future<void> load() async {
    final storage = await HudaStorage.instance();
    final stored = storage.getString(HudaStorage.keyKiswahEra);
    final match = KiswahEra.values.where((e) => e.name == stored);
    if (match.isNotEmpty) {
      _era = match.first;
      HudaColors.apply(_era);
      notifyListeners();
    }
  }

  Future<void> setEra(KiswahEra era) async {
    if (era == _era) return;
    _era = era;
    HudaColors.apply(era);
    notifyListeners();
    final storage = await HudaStorage.instance();
    await storage.setString(HudaStorage.keyKiswahEra, era.name);
  }
}

/// Single app-wide instance — this app has no DI framework, and one
/// ChangeNotifier for "which Kiswah era is active" doesn't need one.
final themeController = ThemeController();
