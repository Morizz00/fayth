import 'package:flutter/material.dart';

import '../../core/theme.dart';
import '../../core/theme_controller.dart';

class ProfilePage extends StatelessWidget {
  const ProfilePage({super.key});

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Text('Profile', style: HudaTheme.display(size: 32)),
          const SizedBox(height: 16),
          Container(
            padding: const EdgeInsets.all(16),
            decoration: HudaTheme.surface,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('Local guest', style: TextStyle(fontWeight: FontWeight.w600)),
                const SizedBox(height: 6),
                Text(
                  'Everything you see — bookmarks, counters, prayer settings — is stored '
                  'only on this device. Sign-in will only ever exist to sync that data; '
                  "it isn't on yet, and it will stay optional.",
                  style: TextStyle(color: HudaColors.muted, fontSize: 13, height: 1.4),
                ),
              ],
            ),
          ),
          const SizedBox(height: 20),
          Text('Kiswah', style: HudaTheme.display(size: 22)),
          const SizedBox(height: 2),
          Text(
            'The Kaaba\'s covering has changed color across history. Pick an era.',
            style: TextStyle(color: HudaColors.muted, fontSize: 13),
          ),
          const SizedBox(height: 12),
          AnimatedBuilder(
            animation: themeController,
            builder: (context, _) => Column(
              children: [
                for (final entry in kKiswahPalettes.entries)
                  _EraTile(
                    era: entry.key,
                    palette: entry.value,
                    selected: themeController.era == entry.key,
                    onTap: () => themeController.setEra(entry.key),
                  ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _EraTile extends StatelessWidget {
  const _EraTile({
    required this.era,
    required this.palette,
    required this.selected,
    required this.onTap,
  });

  final KiswahEra era;
  final HudaPalette palette;
  final bool selected;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 10),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(16),
        child: Material(
          color: Colors.transparent,
          child: InkWell(
            onTap: onTap,
            child: Container(
              padding: const EdgeInsets.all(12),
              decoration: BoxDecoration(
                color: HudaColors.card,
                borderRadius: BorderRadius.circular(16),
                border: Border.all(
                  color: selected ? HudaColors.gold : HudaColors.stroke,
                  width: selected ? 1.6 : 1,
                ),
              ),
              child: Row(
                children: [
                  _Swatch(color: palette.hero),
                  const SizedBox(width: 6),
                  _Swatch(color: palette.gold),
                  const SizedBox(width: 6),
                  _Swatch(color: palette.accent),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Text(palette.label, style: const TextStyle(fontWeight: FontWeight.w500)),
                  ),
                  if (selected) Icon(Icons.check_circle, color: HudaColors.gold, size: 20),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}

class _Swatch extends StatelessWidget {
  const _Swatch({required this.color});
  final Color color;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: 22,
      height: 22,
      decoration: BoxDecoration(
        color: color,
        shape: BoxShape.circle,
        border: Border.all(color: Colors.black12),
      ),
    );
  }
}
