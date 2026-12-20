import 'package:flutter/material.dart';

import 'surah_page.dart';

Route<void> surahRoute(int surahNumber) {
  return MaterialPageRoute(builder: (_) => SurahPage(surahNumber: surahNumber));
}
