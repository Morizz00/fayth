import 'package:flutter/material.dart';

import '../../core/theme.dart';
import '../../shared/widgets/reveal.dart';
import 'adhkar_detail_page.dart';
import 'adhkar_models.dart';
import 'adhkar_repository.dart';

class AdhkarListPage extends StatefulWidget {
  const AdhkarListPage({super.key});

  @override
  State<AdhkarListPage> createState() => _AdhkarListPageState();
}

class _AdhkarListPageState extends State<AdhkarListPage> {
  List<AzkarCollection>? _collections;

  @override
  void initState() {
    super.initState();
    AdhkarRepository.load().then((c) {
      if (mounted) setState(() => _collections = c);
    });
  }

  @override
  Widget build(BuildContext context) {
    final collections = _collections;
    return SafeArea(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Adhkar', style: HudaTheme.display(size: 32)),
            Text('Arabic text, referenced per item. English translations to follow.',
                style: TextStyle(color: HudaColors.muted, fontSize: 13)),
            const SizedBox(height: 16),
            Expanded(
              child: collections == null
                  ? Center(child: CircularProgressIndicator(color: HudaColors.gold))
                  : GridView.count(
                      crossAxisCount: 2,
                      mainAxisSpacing: 12,
                      crossAxisSpacing: 12,
                      childAspectRatio: 1.3,
                      children: [
                        for (final (i, c) in collections.indexed)
                          StaggerItem(index: i, child: _tile(context, c)),
                      ],
                    ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _tile(BuildContext context, AzkarCollection c) {
    return InkWell(
      borderRadius: BorderRadius.circular(18),
      onTap: () => Navigator.of(context)
          .push(MaterialPageRoute(builder: (_) => AdhkarDetailPage(collection: c))),
      child: Container(
        padding: const EdgeInsets.all(14),
        decoration: HudaTheme.surface,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(c.title, style: HudaTheme.display(size: 20)),
            Text('${c.items.length} items', style: TextStyle(color: HudaColors.muted, fontSize: 12)),
          ],
        ),
      ),
    );
  }
}
