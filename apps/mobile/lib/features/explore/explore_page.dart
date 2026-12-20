import 'package:flutter/material.dart';

import '../../core/theme.dart';
import '../../shared/widgets/reveal.dart';
import '../adhkar/adhkar_list_page.dart';
import '../dhikr/dhikr_page.dart';
import '../prayer/daily_timings_page.dart';
import '../qibla/qibla_page.dart';

class _ExploreItem {
  const _ExploreItem(this.title, this.body, this.builder);
  final String title;
  final String body;
  final WidgetBuilder builder;
}

class ExplorePage extends StatelessWidget {
  const ExplorePage({super.key});

  @override
  Widget build(BuildContext context) {
    final items = <_ExploreItem>[
      _ExploreItem('Qibla', 'Direction of the Kaaba', (_) => const QiblaPage()),
      _ExploreItem('Dhikr', 'A private counter on this device', (_) => const DhikrPage()),
      _ExploreItem('Adhkar', 'Morning, evening, and situational sets', (_) => const AdhkarListPage()),
      _ExploreItem('Daily timings', 'Sehri, Ishraq, Duha, Tahajjud, and more', (_) => const DailyTimingsPage()),
    ];

    return SafeArea(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Reveal(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('Explore', style: HudaTheme.display(size: 32)),
                  Text('Knowledge and worship tools, without a social feed.',
                      style: TextStyle(color: HudaColors.muted, fontSize: 13)),
                ],
              ),
            ),
            const SizedBox(height: 16),
            Expanded(
              child: ListView.separated(
                itemCount: items.length,
                separatorBuilder: (context, index) => const SizedBox(height: 10),
                itemBuilder: (context, i) {
                  final item = items[i];
                  return StaggerItem(
                    index: i,
                    child: InkWell(
                      borderRadius: BorderRadius.circular(18),
                      onTap: () => Navigator.of(context)
                          .push(MaterialPageRoute(builder: item.builder)),
                      child: Container(
                        padding: const EdgeInsets.all(16),
                        decoration: HudaTheme.surface,
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(item.title, style: HudaTheme.display(size: 20)),
                            const SizedBox(height: 2),
                            Text(item.body, style: TextStyle(color: HudaColors.muted, fontSize: 13)),
                          ],
                        ),
                      ),
                    ),
                  );
                },
              ),
            ),
          ],
        ),
      ),
    );
  }
}
