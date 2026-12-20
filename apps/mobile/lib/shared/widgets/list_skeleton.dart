import 'package:flutter/material.dart';
import 'package:shimmer/shimmer.dart';

import '../../core/theme.dart';

/// Shimmering placeholder rows shown while bundled JSON assets parse —
/// the Flutter equivalent of the web app's `.skeleton` shimmer class.
class ListSkeleton extends StatelessWidget {
  const ListSkeleton({super.key, this.count = 6, this.height = 60});

  final int count;
  final double height;

  @override
  Widget build(BuildContext context) {
    return Shimmer.fromColors(
      baseColor: HudaColors.soft,
      highlightColor: HudaColors.card,
      period: const Duration(milliseconds: 1400),
      child: ListView.separated(
        padding: const EdgeInsets.fromLTRB(16, 4, 16, 16),
        itemCount: count,
        separatorBuilder: (context, index) => const SizedBox(height: 10),
        itemBuilder: (context, index) => Container(
          height: height,
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(16),
          ),
        ),
      ),
    );
  }
}
