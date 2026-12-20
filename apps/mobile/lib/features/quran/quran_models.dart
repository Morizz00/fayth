class SurahInfo {
  SurahInfo({
    required this.number,
    required this.nameTransliteration,
    required this.nameArabic,
    required this.nameTranslation,
    required this.revelationPlace,
    required this.ayahCount,
  });

  final int number;
  final String nameTransliteration;
  final String nameArabic;
  final String nameTranslation;
  final String revelationPlace;
  final int ayahCount;
}

class Ayah {
  Ayah({
    required this.surahNumber,
    required this.ayahNumber,
    required this.textArabic,
    required this.textTranslation,
    required this.juz,
    required this.page,
    required this.sajda,
  });

  final int surahNumber;
  final int ayahNumber;
  final String textArabic;
  final String textTranslation;
  final int juz;
  final int page;
  final bool sajda;

  /// Stable global id, matches the surahId*1000+ayahNumber convention
  /// used on the web app (apps/web/src/lib/quran-local.ts) for consistency.
  int get id => surahNumber * 1000 + ayahNumber;
}
