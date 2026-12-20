import 'package:flutter/material.dart';
import '../../core/theme.dart';

/// Thin rounded progress bar, mirrors the web app's `Progress` component.
class HudaProgressBar extends StatelessWidget {
  const HudaProgressBar({super.key, required this.value, this.height = 7});

  /// 0..1
  final double value;
  final double height;

  @override
  Widget build(BuildContext context) {
    return ClipRRect(
      borderRadius: BorderRadius.circular(height),
      child: SizedBox(
        height: height,
        child: Stack(
          children: [
            Container(color: HudaColors.soft),
            FractionallySizedBox(
              widthFactor: value.clamp(0, 1),
              child: Container(
                decoration: BoxDecoration(
                  gradient: LinearGradient(colors: [HudaColors.accent, HudaColors.gold]),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
