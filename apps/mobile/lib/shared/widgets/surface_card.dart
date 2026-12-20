import 'package:flutter/material.dart';
import '../../core/theme.dart';

/// Bordered, gently-shadowed card matching the web app's `.surface` style
/// (apps/web/src/app/globals.css).
class SurfaceCard extends StatelessWidget {
  const SurfaceCard({super.key, required this.child, this.padding, this.onTap});

  final Widget child;
  final EdgeInsetsGeometry? padding;
  final VoidCallback? onTap;

  @override
  Widget build(BuildContext context) {
    final card = Container(
      padding: padding ?? const EdgeInsets.all(16),
      decoration: HudaTheme.surface,
      child: child,
    );
    if (onTap == null) return card;
    return ClipRRect(
      borderRadius: BorderRadius.circular(20),
      child: Material(
        color: Colors.transparent,
        child: InkWell(onTap: onTap, child: card),
      ),
    );
  }
}
