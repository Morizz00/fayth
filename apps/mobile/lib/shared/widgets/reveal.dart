import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';

/// Fade + slide-up entrance, the Flutter-native equivalent of the web app's
/// GSAP-driven `Reveal` component. Respects reduced-motion.
class Reveal extends StatelessWidget {
  const Reveal({super.key, required this.child, this.delay = Duration.zero});

  final Widget child;
  final Duration delay;

  @override
  Widget build(BuildContext context) {
    if (MediaQuery.maybeOf(context)?.disableAnimations ?? false) return child;
    return child
        .animate()
        .fadeIn(duration: 420.ms, delay: delay, curve: Curves.easeOut)
        .slideY(begin: 0.08, end: 0, duration: 420.ms, delay: delay, curve: Curves.easeOut);
  }
}

/// Wraps a list/grid item with a [Reveal] whose delay increases with
/// [index], giving a staggered cascade — the equivalent of the web app's
/// `StaggerGroup`. Delay is capped so long lists don't take forever to
/// finish animating in.
class StaggerItem extends StatelessWidget {
  const StaggerItem({super.key, required this.index, required this.child});

  final int index;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    final step = index.clamp(0, 10);
    return Reveal(delay: Duration(milliseconds: 45 * step), child: child);
  }
}
