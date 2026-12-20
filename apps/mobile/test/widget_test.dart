import 'package:flutter_test/flutter_test.dart';

import 'package:huda_mobile/main.dart';

void main() {
  testWidgets('HudaApp builds and shows the bottom nav', (WidgetTester tester) async {
    await tester.pumpWidget(const HudaApp());
    await tester.pump();
    // flutter_animate schedules its per-widget delay via a Timer; advance
    // past the longest Reveal/StaggerItem delay+duration so none are left
    // pending when the tree is torn down (EmberFog's looping ticker is
    // unaffected by pump(duration), unlike pumpAndSettle which would hang on it).
    await tester.pump(const Duration(milliseconds: 700));

    expect(find.text('Home'), findsOneWidget);
    expect(find.text('Quran'), findsOneWidget);
    expect(find.text('Prayer'), findsOneWidget);
  });
}
