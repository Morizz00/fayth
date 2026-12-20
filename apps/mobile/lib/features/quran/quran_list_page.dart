import 'package:flutter/material.dart';

import '../../core/theme.dart';
import '../../shared/widgets/list_skeleton.dart';
import '../../shared/widgets/reveal.dart';
import 'quran_models.dart';
import 'quran_page_route.dart';
import 'quran_repository.dart';
import 'search_page.dart';

class QuranListPage extends StatefulWidget {
  const QuranListPage({super.key});

  @override
  State<QuranListPage> createState() => _QuranListPageState();
}

class _QuranListPageState extends State<QuranListPage> {
  List<SurahInfo>? _surahs;

  @override
  void initState() {
    super.initState();
    QuranRepository.load().then((repo) {
      if (mounted) setState(() => _surahs = repo.surahs);
    });
  }

  @override
  Widget build(BuildContext context) {
    final surahs = _surahs;
    return SafeArea(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 16, 16, 8),
            child: Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('Quran', style: HudaTheme.display(size: 32)),
                      Text(
                        surahs == null ? 'Loading…' : '${surahs.length} surahs',
                        style: TextStyle(color: HudaColors.muted, fontSize: 13),
                      ),
                    ],
                  ),
                ),
                IconButton(
                  onPressed: () => Navigator.of(context)
                      .push(MaterialPageRoute(builder: (_) => const SearchPage())),
                  icon: Icon(Icons.search, color: HudaColors.gold),
                ),
              ],
            ),
          ),
          Expanded(
            child: surahs == null
                ? const ListSkeleton()
                : ListView.separated(
                    padding: const EdgeInsets.fromLTRB(16, 0, 16, 96),
                    itemCount: surahs.length,
                    separatorBuilder: (context, index) => Divider(height: 1, color: HudaColors.stroke),
                    itemBuilder: (context, i) {
                      final s = surahs[i];
                      return StaggerItem(
                        index: i,
                        child: ListTile(
                          onTap: () => Navigator.of(context).push(surahRoute(s.number)),
                          leading: CircleAvatar(
                            radius: 18,
                            backgroundColor: HudaColors.soft,
                            child: Text('${s.number}',
                                style: TextStyle(fontSize: 12, color: HudaColors.gold)),
                          ),
                          title: Text(s.nameTransliteration,
                              style: const TextStyle(fontWeight: FontWeight.w600)),
                          subtitle: Text('${s.nameTranslation} · ${s.ayahCount} ayahs',
                              style: TextStyle(color: HudaColors.muted, fontSize: 12)),
                          trailing: Text(s.nameArabic, style: HudaTheme.arabic(size: 20)),
                        ),
                      );
                    },
                  ),
          ),
        ],
      ),
    );
  }
}
