import 'dart:convert';
import 'package:flutter/services.dart' show rootBundle;

import 'adhkar_models.dart';

/// Loads bundled azkar JSON (assets/azkar/*.json).
///
/// Source: a community-compiled, reference-noted azkar dataset (the "bless"
/// field on each item cites the virtue/occasion, matching the well-known
/// Hisnul Muslim collection) — not generated or paraphrased by this app.
/// Arabic only for this first build; English translations are a follow-up.
class AdhkarRepository {
  static const _files = <String, String>{
    'azkar-sabah': 'Morning',
    'azkar-masaa': 'Evening',
    'sleep': 'Sleep',
    'after_prayer': 'After prayer',
    'travel': 'Travel',
    'food': 'Food',
    'home': 'Home',
    'mosque': 'Mosque',
    'wudu': 'Wudu',
  };

  static List<AzkarCollection>? _cache;

  static Future<List<AzkarCollection>> load() async {
    if (_cache != null) return _cache!;
    final out = <AzkarCollection>[];
    for (final entry in _files.entries) {
      final raw = jsonDecode(await rootBundle.loadString('assets/azkar/${entry.key}.json')) as List;
      out.add(AzkarCollection(
        slug: entry.key,
        title: entry.value,
        items: [for (final j in raw) AzkarItem.fromJson(j as Map<String, dynamic>)],
      ));
    }
    _cache = out;
    return out;
  }
}
