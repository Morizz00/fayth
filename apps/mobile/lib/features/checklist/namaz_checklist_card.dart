import 'package:flutter/material.dart';
import 'package:flutter/services.dart' show HapticFeedback;

import '../../core/theme.dart';
import '../../shared/widgets/progress_bar.dart';
import 'namaz_checklist_repository.dart';

/// Today's five-prayer checklist, surfaced right on the Home page so it's
/// the first thing seen each day rather than buried in a tab.
class NamazChecklistCard extends StatefulWidget {
  const NamazChecklistCard({super.key});

  @override
  State<NamazChecklistCard> createState() => _NamazChecklistCardState();
}

class _NamazChecklistCardState extends State<NamazChecklistCard> {
  Set<String> _done = {};
  List<double> _week = const [];
  bool _loaded = false;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final today = DateTime.now();
    final done = await NamazChecklistRepository.forDate(today);
    final week = await NamazChecklistRepository.recentCompletion();
    if (!mounted) return;
    setState(() {
      _done = done;
      _week = week;
      _loaded = true;
    });
  }

  Future<void> _toggle(String key) async {
    HapticFeedback.selectionClick();
    setState(() {
      if (_done.contains(key)) {
        _done.remove(key);
      } else {
        _done.add(key);
      }
    });
    await NamazChecklistRepository.saveForDate(DateTime.now(), _done);
    final week = await NamazChecklistRepository.recentCompletion();
    if (mounted) setState(() => _week = week);
  }

  @override
  Widget build(BuildContext context) {
    final progress = _loaded ? _done.length / kNamazPrayers.length : 0.0;
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: HudaTheme.surface,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Text('Today\'s prayers', style: HudaTheme.display(size: 20)),
              Text('${_done.length} / ${kNamazPrayers.length}',
                  style: TextStyle(color: HudaColors.muted, fontSize: 13)),
            ],
          ),
          const SizedBox(height: 10),
          HudaProgressBar(value: progress),
          const SizedBox(height: 14),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              for (final (key, label) in kNamazPrayers) _PrayerChip(
                label: label,
                checked: _done.contains(key),
                onTap: () => _toggle(key),
              ),
            ],
          ),
          if (_week.isNotEmpty) ...[
            const SizedBox(height: 14),
            Row(
              children: [
                for (final v in _week)
                  Expanded(
                    child: Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 2),
                      child: HudaProgressBar(value: v, height: 5),
                    ),
                  ),
              ],
            ),
            const SizedBox(height: 4),
            Text('Last 7 days', style: TextStyle(color: HudaColors.muted, fontSize: 11)),
          ],
        ],
      ),
    );
  }
}

class _PrayerChip extends StatelessWidget {
  const _PrayerChip({required this.label, required this.checked, required this.onTap});

  final String label;
  final bool checked;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(999),
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: onTap,
          child: AnimatedContainer(
            duration: const Duration(milliseconds: 220),
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
            decoration: BoxDecoration(
              color: checked ? HudaColors.gold.withValues(alpha: 0.18) : HudaColors.soft,
              borderRadius: BorderRadius.circular(999),
              border: Border.all(color: checked ? HudaColors.gold : Colors.transparent),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(
                  checked ? Icons.check_circle : Icons.circle_outlined,
                  size: 15,
                  color: checked ? HudaColors.gold : HudaColors.muted,
                ),
                const SizedBox(width: 6),
                Text(
                  label,
                  style: TextStyle(
                    fontSize: 12.5,
                    fontWeight: checked ? FontWeight.w600 : FontWeight.w400,
                    color: checked ? HudaColors.foreground : HudaColors.muted,
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
