import 'dart:convert';
import 'package:flutter/services.dart' show rootBundle;

import 'quran_models.dart';

/// Loads the bundled Quran data (assets/quran/{ar,en,meta}.json).
///
/// Source: Tanzil Project Uthmani Hafs text + Abdullah Yusuf Ali's public
/// domain English translation, both served via the Unlicense-covered
/// fawazahmed0/quran-api mirror. Full 114 surahs / 6236 ayahs, bundled for
/// fully offline use — no network call, matches PLAN.md's offline-first
/// principle.
class QuranRepository {
  QuranRepository._(this._surahs, this._ayahsBySurah);

  final List<SurahInfo> _surahs;
  final Map<int, List<Ayah>> _ayahsBySurah;

  static QuranRepository? _instance;

  static Future<QuranRepository> load() async {
    if (_instance != null) return _instance!;

    final arRaw = jsonDecode(await rootBundle.loadString('assets/quran/ar.json'));
    final enRaw = jsonDecode(await rootBundle.loadString('assets/quran/en.json'));
    final metaRaw = jsonDecode(await rootBundle.loadString('assets/quran/meta.json'));

    final arText = <String, String>{};
    for (final v in arRaw['quran'] as List) {
      arText['${v['chapter']}_${v['verse']}'] = v['text'] as String;
    }
    final enText = <String, String>{};
    for (final v in enRaw['quran'] as List) {
      enText['${v['chapter']}_${v['verse']}'] = v['text'] as String;
    }

    final surahs = <SurahInfo>[];
    final ayahsBySurah = <int, List<Ayah>>{};

    for (final chapter in metaRaw['chapters'] as List) {
      final number = chapter['chapter'] as int;
      final verses = chapter['verses'] as List;
      surahs.add(SurahInfo(
        number: number,
        nameTransliteration: chapter['name'] as String,
        nameArabic: chapter['arabicname'] as String,
        nameTranslation: chapter['englishname'] as String,
        revelationPlace: (chapter['revelation'] as String).toLowerCase(),
        ayahCount: verses.length,
      ));

      ayahsBySurah[number] = [
        for (final v in verses)
          Ayah(
            surahNumber: number,
            ayahNumber: v['verse'] as int,
            textArabic: arText['${number}_${v['verse']}'] ?? '',
            textTranslation: enText['${number}_${v['verse']}'] ?? '',
            juz: v['juz'] as int,
            page: v['page'] as int,
            sajda: v['sajda'] == true,
          ),
      ];
    }

    _instance = QuranRepository._(surahs, ayahsBySurah);
    return _instance!;
  }

  List<SurahInfo> get surahs => _surahs;

  SurahInfo? surah(int number) => _surahs.where((s) => s.number == number).firstOrNull;

  List<Ayah> ayahsFor(int surahNumber) => _ayahsBySurah[surahNumber] ?? const [];

  Ayah? ayah(int surahNumber, int ayahNumber) =>
      ayahsFor(surahNumber).where((a) => a.ayahNumber == ayahNumber).firstOrNull;

  List<Ayah> search(String query, {int limit = 30}) {
    final q = query.trim();
    if (q.isEmpty) return const [];
    final qLower = q.toLowerCase();
    final results = <Ayah>[];
    for (final list in _ayahsBySurah.values) {
      for (final a in list) {
        if (a.textArabic.contains(q) || a.textTranslation.toLowerCase().contains(qLower)) {
          results.add(a);
          if (results.length >= limit) return results;
        }
      }
    }
    return results;
  }
}

extension _FirstOrNull<T> on Iterable<T> {
  T? get firstOrNull => isEmpty ? null : first;
}
