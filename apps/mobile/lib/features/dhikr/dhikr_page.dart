import 'package:flutter/material.dart';
import 'package:flutter/services.dart' show HapticFeedback;

import '../../core/storage.dart';
import '../../core/theme.dart';

class DhikrPage extends StatefulWidget {
  const DhikrPage({super.key});

  @override
  State<DhikrPage> createState() => _DhikrPageState();
}

class _DhikrPageState extends State<DhikrPage> {
  int _count = 0;
  int _target = 33;

  @override
  void initState() {
    super.initState();
    HudaStorage.instance().then((s) {
      setState(() {
        _count = s.getInt(HudaStorage.keyDhikrCount) ?? 0;
        _target = s.getInt(HudaStorage.keyDhikrTarget) ?? 33;
      });
    });
  }

  Future<void> _tap() async {
    HapticFeedback.lightImpact();
    setState(() => _count++);
    (await HudaStorage.instance()).setInt(HudaStorage.keyDhikrCount, _count);
  }

  Future<void> _reset() async {
    setState(() => _count = 0);
    (await HudaStorage.instance()).setInt(HudaStorage.keyDhikrCount, 0);
  }

  Future<void> _toggleTarget() async {
    setState(() => _target = _target == 33 ? 99 : 33);
    (await HudaStorage.instance()).setInt(HudaStorage.keyDhikrTarget, _target);
  }

  @override
  Widget build(BuildContext context) {
    final progress = (_count / _target).clamp(0, 1).toDouble();
    return SafeArea(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text('Dhikr', style: HudaTheme.display(size: 32)),
            Text('Stays on this device. No account required.',
                style: TextStyle(color: HudaColors.muted, fontSize: 13)),
            const SizedBox(height: 24),
            Expanded(
              child: Center(
                child: GestureDetector(
                  onTap: _tap,
                  child: Container(
                    width: 240,
                    height: 240,
                    decoration: BoxDecoration(
                      shape: BoxShape.circle,
                      color: HudaColors.card,
                      border: Border.all(color: HudaColors.gold.withValues(alpha: 0.4), width: 1.5),
                      boxShadow: [
                        BoxShadow(
                          color: HudaColors.stroke.withValues(alpha: 0.5),
                          blurRadius: 22,
                          offset: const Offset(0, 10),
                        ),
                      ],
                    ),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        Text('$_count',
                            style: HudaTheme.display(size: 64).copyWith(color: HudaColors.gold)),
                        Text('of $_target', style: TextStyle(color: HudaColors.muted)),
                      ],
                    ),
                  ),
                ),
              ),
            ),
            ClipRRect(
              borderRadius: BorderRadius.circular(8),
              child: LinearProgressIndicator(
                value: progress,
                minHeight: 6,
                backgroundColor: HudaColors.soft,
                color: HudaColors.gold,
              ),
            ),
            const SizedBox(height: 16),
            Row(
              children: [
                Expanded(
                  child: OutlinedButton(onPressed: _reset, child: const Text('Reset')),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: TextButton(
                    onPressed: _toggleTarget,
                    child: Text('Target ${_target == 33 ? 99 : 33}'),
                  ),
                ),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
