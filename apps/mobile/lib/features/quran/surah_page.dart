import 'package:flutter/material.dart';

import '../../core/storage.dart';
import '../../core/theme.dart';
import 'quran_models.dart';
import 'quran_repository.dart';

class SurahPage extends StatefulWidget {
  const SurahPage({super.key, required this.surahNumber});

  final int surahNumber;

  @override
  State<SurahPage> createState() => _SurahPageState();
}

class _SurahPageState extends State<SurahPage> {
  SurahInfo? _info;
  List<Ayah> _ayahs = const [];

  @override
  void initState() {
    super.initState();
    QuranRepository.load().then((repo) async {
      final info = repo.surah(widget.surahNumber);
      if (!mounted) return;
      setState(() {
        _info = info;
        _ayahs = repo.ayahsFor(widget.surahNumber);
      });
      if (info != null) {
        final storage = await HudaStorage.instance();
        await storage.setString(
          HudaStorage.keyLastSurah,
          '${info.number}|${info.nameTransliteration}',
        );
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    final info = _info;
    return Scaffold(
      backgroundColor: HudaColors.background,
      appBar: AppBar(title: Text(info?.nameTransliteration ?? 'Surah')),
      body: info == null
          ? Center(child: CircularProgressIndicator(color: HudaColors.gold))
          : ListView(
              padding: const EdgeInsets.fromLTRB(16, 8, 16, 32),
              children: [
                Center(
                  child: Column(
                    children: [
                      Text(info.nameArabic, style: HudaTheme.arabic(size: 30).copyWith(color: HudaColors.gold)),
                      const SizedBox(height: 4),
                      Text(
                        '${info.nameTranslation} · ${info.revelationPlace} · ${info.ayahCount} ayahs',
                        style: TextStyle(color: HudaColors.muted, fontSize: 12),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 16),
                for (final a in _ayahs) _ayahCard(a),
              ],
            ),
    );
  }

  Widget _ayahCard(Ayah a) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(16),
      decoration: HudaTheme.surface,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text('${a.surahNumber}:${a.ayahNumber}',
                  style: TextStyle(color: HudaColors.muted, fontSize: 11)),
              Container(
                width: 26,
                height: 26,
                alignment: Alignment.center,
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  border: Border.all(color: HudaColors.gold.withValues(alpha: 0.5)),
                ),
                child: Text('${a.ayahNumber}',
                    style: TextStyle(fontSize: 11, color: HudaColors.gold)),
              ),
            ],
          ),
          const SizedBox(height: 10),
          Text(a.textArabic, textAlign: TextAlign.right, style: HudaTheme.arabic(size: 24)),
          const SizedBox(height: 10),
          Text(a.textTranslation, style: TextStyle(color: HudaColors.muted, fontSize: 13, height: 1.4)),
        ],
      ),
    );
  }
}
