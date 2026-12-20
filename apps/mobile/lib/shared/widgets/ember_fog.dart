import 'dart:math';
import 'package:flutter/material.dart';

/// Slow-drifting, soft-edged color blobs — the lightweight 2D-painter
/// equivalent of the web app's WebGL Vanta fog (no WebGL in Flutter, and a
/// particle shader would be overkill for a phone-sized hero card). Tinted by
/// whatever colors are passed in, so it re-themes with the active Kiswah era.
class EmberFog extends StatefulWidget {
  const EmberFog({super.key, required this.colors});

  final List<Color> colors;

  @override
  State<EmberFog> createState() => _EmberFogState();
}

class _EmberFogState extends State<EmberFog> with SingleTickerProviderStateMixin {
  late final AnimationController _controller;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(vsync: this, duration: const Duration(seconds: 20))..repeat();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final reduceMotion = MediaQuery.maybeOf(context)?.disableAnimations ?? false;
    return IgnorePointer(
      child: AnimatedBuilder(
        animation: _controller,
        builder: (context, _) => CustomPaint(
          painter: _EmberFogPainter(t: reduceMotion ? 0 : _controller.value, colors: widget.colors),
          size: Size.infinite,
        ),
      ),
    );
  }
}

class _Blob {
  const _Blob(this.dx, this.dy, this.radius, this.phase);
  final double dx;
  final double dy;
  final double radius;
  final double phase;
}

const _blobs = [
  _Blob(0.18, 0.28, 0.6, 0.0),
  _Blob(0.82, 0.12, 0.5, 0.33),
  _Blob(0.58, 0.88, 0.55, 0.66),
];

class _EmberFogPainter extends CustomPainter {
  _EmberFogPainter({required this.t, required this.colors});

  final double t;
  final List<Color> colors;

  @override
  void paint(Canvas canvas, Size size) {
    for (var i = 0; i < _blobs.length; i++) {
      final blob = _blobs[i];
      final angle = (t + blob.phase) * 2 * pi;
      final cx = (blob.dx + 0.05 * cos(angle)) * size.width;
      final cy = (blob.dy + 0.05 * sin(angle)) * size.height;
      final radius = blob.radius * size.shortestSide;
      final color = colors[i % colors.length];
      final paint = Paint()
        ..shader = RadialGradient(
          colors: [color.withValues(alpha: 0.38), color.withValues(alpha: 0)],
        ).createShader(Rect.fromCircle(center: Offset(cx, cy), radius: radius))
        ..maskFilter = const MaskFilter.blur(BlurStyle.normal, 36);
      canvas.drawCircle(Offset(cx, cy), radius, paint);
    }
  }

  @override
  bool shouldRepaint(covariant _EmberFogPainter oldDelegate) => oldDelegate.t != t;
}
