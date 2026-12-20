import 'package:flutter/material.dart';

import '../../core/theme.dart';
import 'adhkar_models.dart';

class AdhkarDetailPage extends StatelessWidget {
  const AdhkarDetailPage({super.key, required this.collection});

  final AzkarCollection collection;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: HudaColors.background,
      appBar: AppBar(title: Text(collection.title)),
      body: ListView.builder(
        padding: const EdgeInsets.all(16),
        itemCount: collection.items.length,
        itemBuilder: (context, i) {
          final item = collection.items[i];
          return Container(
            margin: const EdgeInsets.only(bottom: 12),
            padding: const EdgeInsets.all(16),
            decoration: HudaTheme.surface,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text(item.text, textAlign: TextAlign.right, style: HudaTheme.arabic(size: 22)),
                const SizedBox(height: 10),
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    if (item.repeat > 1)
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                        decoration: BoxDecoration(
                          color: HudaColors.soft,
                          borderRadius: BorderRadius.circular(999),
                        ),
                        child: Text('× ${item.repeat}',
                            style: TextStyle(fontSize: 11, color: HudaColors.gold)),
                      )
                    else
                      const SizedBox(),
                  ],
                ),
                if (item.note != null) ...[
                  const SizedBox(height: 8),
                  Text(item.note!, style: TextStyle(color: HudaColors.muted, fontSize: 12)),
                ],
              ],
            ),
          );
        },
      ),
    );
  }
}
