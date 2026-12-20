import 'package:flutter/material.dart';

import '../../core/theme.dart';
import 'quran_models.dart';
import 'quran_repository.dart';

class SearchPage extends StatefulWidget {
  const SearchPage({super.key});

  @override
  State<SearchPage> createState() => _SearchPageState();
}

class _SearchPageState extends State<SearchPage> {
  final _controller = TextEditingController();
  List<Ayah> _results = const [];
  QuranRepository? _repo;

  @override
  void initState() {
    super.initState();
    QuranRepository.load().then((repo) => setState(() => _repo = repo));
  }

  void _search(String q) {
    final repo = _repo;
    setState(() => _results = repo == null ? const [] : repo.search(q));
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: HudaColors.background,
      appBar: AppBar(
        title: TextField(
          controller: _controller,
          autofocus: true,
          onChanged: _search,
          decoration: const InputDecoration(
            hintText: 'Search the Quran…',
            border: InputBorder.none,
          ),
        ),
      ),
      body: _results.isEmpty
          ? Padding(
              padding: const EdgeInsets.all(24),
              child: Text(
                'Searches the full bundled Quran text and the Yusuf Ali translation.',
                style: TextStyle(color: HudaColors.muted),
              ),
            )
          : ListView.builder(
              padding: const EdgeInsets.all(16),
              itemCount: _results.length,
              itemBuilder: (context, i) {
                final a = _results[i];
                return Container(
                  margin: const EdgeInsets.only(bottom: 12),
                  padding: const EdgeInsets.all(14),
                  decoration: HudaTheme.surface,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      Text('${a.surahNumber}:${a.ayahNumber}',
                          style: TextStyle(color: HudaColors.gold, fontSize: 11)),
                      const SizedBox(height: 6),
                      Text(a.textArabic, textAlign: TextAlign.right, style: HudaTheme.arabic(size: 20)),
                      const SizedBox(height: 6),
                      Text(a.textTranslation, style: TextStyle(color: HudaColors.muted, fontSize: 12)),
                    ],
                  ),
                );
              },
            ),
    );
  }
}
