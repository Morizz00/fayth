import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

/// One color palette per Kiswah era, using the hex values from the historical
/// reference table (Prophet-era Yemeni Burud, Rashidun Al-Qubati white,
/// Zubayr red brocade, Fatimid gold, early-Abbasid green, modern black+gold).
enum KiswahEra { prophet, rashidun, zubayr, fatimid, abbasidEarly, modern }

class HudaPalette {
  const HudaPalette({
    required this.label,
    required this.background,
    required this.foreground,
    required this.muted,
    required this.card,
    required this.stroke,
    required this.accent,
    required this.accentFg,
    required this.gold,
    required this.hero,
    required this.heroDeep,
    required this.heroFg,
    required this.soft,
  });

  final String label;
  final Color background;
  final Color foreground;
  final Color muted;
  final Color card;
  final Color stroke;
  final Color accent;
  final Color accentFg;
  final Color gold;
  final Color hero;
  final Color heroDeep;
  final Color heroFg;
  final Color soft;
}

const Map<KiswahEra, HudaPalette> kKiswahPalettes = {
  KiswahEra.prophet: HudaPalette(
    label: 'Prophet — Yemeni Burud',
    background: Color(0xFFF4ECE6),
    foreground: Color(0xFF2B1414),
    muted: Color(0xFF7A5B5B),
    card: Color(0xFFFDFAF7),
    stroke: Color(0xFFE3C9C9),
    accent: Color(0xFF7A1C1C),
    accentFg: Color(0xFFF4F0EA),
    gold: Color(0xFFB08D57),
    hero: Color(0xFF5A1414),
    heroDeep: Color(0xFF2B0A0A),
    heroFg: Color(0xFFF4F0EA),
    soft: Color(0xFFEAD6D6),
  ),
  KiswahEra.rashidun: HudaPalette(
    label: 'Rashidun — Al-Qubati White',
    background: Color(0xFFF2F1EC),
    foreground: Color(0xFF1C1C1A),
    muted: Color(0xFF6B6A63),
    card: Color(0xFFFDFBF7),
    stroke: Color(0xFFDAD7CC),
    accent: Color(0xFF8A7B4F),
    accentFg: Color(0xFFFDFBF7),
    gold: Color(0xFFB08D57),
    hero: Color(0xFF2E2C24),
    heroDeep: Color(0xFF17160F),
    heroFg: Color(0xFFFDFBF7),
    soft: Color(0xFFE6E3D8),
  ),
  KiswahEra.zubayr: HudaPalette(
    label: 'Ibn al-Zubayr — Red Brocade',
    background: Color(0xFFF3E6E9),
    foreground: Color(0xFF240912),
    muted: Color(0xFF7A4A54),
    card: Color(0xFFFCF4F6),
    stroke: Color(0xFFE0BFC8),
    accent: Color(0xFF800020),
    accentFg: Color(0xFFF7E8EC),
    gold: Color(0xFFC9A54B),
    hero: Color(0xFF4D0014),
    heroDeep: Color(0xFF26000A),
    heroFg: Color(0xFFF7E8EC),
    soft: Color(0xFFEBD0D7),
  ),
  KiswahEra.fatimid: HudaPalette(
    label: 'Fatimid — Gold',
    background: Color(0xFFF7EEDD),
    foreground: Color(0xFF2B2011),
    muted: Color(0xFF7A6A45),
    card: Color(0xFFFDF8EC),
    stroke: Color(0xFFE6D2A0),
    accent: Color(0xFFB8860B),
    accentFg: Color(0xFF2B2011),
    gold: Color(0xFFE5A93B),
    hero: Color(0xFF4A3615),
    heroDeep: Color(0xFF241A09),
    heroFg: Color(0xFFFDF2DA),
    soft: Color(0xFFEFDFB5),
  ),
  KiswahEra.abbasidEarly: HudaPalette(
    label: 'Al-Nasir — Islamic Green',
    background: Color(0xFFEAF0E8),
    foreground: Color(0xFF0E1F10),
    muted: Color(0xFF53674F),
    card: Color(0xFFF7FAF5),
    stroke: Color(0xFFCADECA),
    accent: Color(0xFF004B23),
    accentFg: Color(0xFFEAF5EA),
    gold: Color(0xFFB08D57),
    hero: Color(0xFF07300F),
    heroDeep: Color(0xFF031708),
    heroFg: Color(0xFFEAF5EA),
    soft: Color(0xFFD5E6D2),
  ),
  KiswahEra.modern: HudaPalette(
    label: 'Today — Black & Gold',
    background: Color(0xFFF1EEE8),
    foreground: Color(0xFF14110E),
    muted: Color(0xFF6B6459),
    card: Color(0xFFFCFAF6),
    stroke: Color(0xFFDCD3C0),
    accent: Color(0xFF0B0B0B),
    accentFg: Color(0xFFF1EEE8),
    gold: Color(0xFFC9A54B),
    hero: Color(0xFF0B0B0B),
    heroDeep: Color(0xFF000000),
    heroFg: Color(0xFFF1EEE8),
    soft: Color(0xFFE6DEC9),
  ),
};

/// Mutable "current palette" — reassigned by [ThemeController] when the era
/// changes. Every existing `HudaColors.xxx` reference across the app reads
/// these fields fresh at build time, so a single reassignment (followed by a
/// rebuild of the app root) re-themes everything without touching each page.
class HudaColors {
  static HudaPalette _p = kKiswahPalettes[KiswahEra.modern]!;

  static void apply(KiswahEra era) => _p = kKiswahPalettes[era]!;

  static Color get background => _p.background;
  static Color get foreground => _p.foreground;
  static Color get muted => _p.muted;
  static Color get card => _p.card;
  static Color get stroke => _p.stroke;
  static Color get accent => _p.accent;
  static Color get accentFg => _p.accentFg;
  static Color get gold => _p.gold;
  static Color get hero => _p.hero;
  static Color get heroDeep => _p.heroDeep;
  static Color get heroFg => _p.heroFg;
  static Color get soft => _p.soft;
}

class HudaTheme {
  static ThemeData light() {
    // Every ColorScheme field set explicitly — Material 3 fills unset ones
    // with its own blue/purple defaults, which is why the app read as
    // "generic Material" instead of branded.
    final scheme = ColorScheme(
      brightness: Brightness.light,
      primary: HudaColors.accent,
      onPrimary: HudaColors.accentFg,
      primaryContainer: HudaColors.soft,
      onPrimaryContainer: HudaColors.foreground,
      secondary: HudaColors.gold,
      onSecondary: HudaColors.heroDeep,
      secondaryContainer: HudaColors.soft,
      onSecondaryContainer: HudaColors.foreground,
      tertiary: HudaColors.gold,
      onTertiary: HudaColors.heroDeep,
      error: const Color(0xFFB3261E),
      onError: Colors.white,
      surface: HudaColors.card,
      onSurface: HudaColors.foreground,
      surfaceContainerLowest: HudaColors.background,
      surfaceContainerLow: HudaColors.background,
      surfaceContainer: HudaColors.card,
      surfaceContainerHigh: HudaColors.card,
      surfaceContainerHighest: HudaColors.soft,
      onSurfaceVariant: HudaColors.muted,
      outline: HudaColors.stroke,
      outlineVariant: HudaColors.stroke,
      shadow: Colors.black,
      scrim: Colors.black,
      inverseSurface: HudaColors.foreground,
      onInverseSurface: HudaColors.background,
      inversePrimary: HudaColors.gold,
    );

    final textTheme = GoogleFonts.outfitTextTheme().apply(
      bodyColor: HudaColors.foreground,
      displayColor: HudaColors.foreground,
    );

    return ThemeData(
      useMaterial3: true,
      scaffoldBackgroundColor: HudaColors.background,
      colorScheme: scheme,
      textTheme: textTheme,
      dividerColor: HudaColors.stroke,
      splashFactory: InkRipple.splashFactory,
      appBarTheme: AppBarTheme(
        backgroundColor: HudaColors.card,
        foregroundColor: HudaColors.foreground,
        elevation: 0,
        centerTitle: false,
      ),
      cardTheme: CardThemeData(
        color: HudaColors.card,
        elevation: 6,
        shadowColor: HudaColors.stroke.withValues(alpha: 0.6),
        surfaceTintColor: Colors.transparent,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(20),
          side: BorderSide(color: HudaColors.gold.withValues(alpha: 0.25)),
        ),
      ),
      navigationBarTheme: NavigationBarThemeData(
        backgroundColor: HudaColors.card,
        elevation: 8,
        shadowColor: HudaColors.stroke.withValues(alpha: 0.6),
        surfaceTintColor: Colors.transparent,
        indicatorColor: HudaColors.gold.withValues(alpha: 0.18),
        labelTextStyle: WidgetStateProperty.resolveWith((states) {
          final selected = states.contains(WidgetState.selected);
          return GoogleFonts.outfit(
            fontSize: 11,
            fontWeight: selected ? FontWeight.w600 : FontWeight.w400,
            color: selected ? HudaColors.gold : HudaColors.muted,
          );
        }),
        iconTheme: WidgetStateProperty.resolveWith((states) {
          final selected = states.contains(WidgetState.selected);
          return IconThemeData(color: selected ? HudaColors.gold : HudaColors.muted);
        }),
      ),
      filledButtonTheme: FilledButtonThemeData(
        style: FilledButton.styleFrom(
          backgroundColor: HudaColors.accent,
          foregroundColor: HudaColors.accentFg,
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 14),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
          textStyle: GoogleFonts.outfit(fontWeight: FontWeight.w600),
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: HudaColors.foreground,
          side: BorderSide(color: HudaColors.gold.withValues(alpha: 0.5)),
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 14),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
          textStyle: GoogleFonts.outfit(fontWeight: FontWeight.w600),
        ),
      ),
      textButtonTheme: TextButtonThemeData(
        style: TextButton.styleFrom(
          foregroundColor: HudaColors.gold,
          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
          textStyle: GoogleFonts.outfit(fontWeight: FontWeight.w600),
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: HudaColors.card,
        contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: BorderSide(color: HudaColors.stroke),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: BorderSide(color: HudaColors.stroke),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(14),
          borderSide: BorderSide(color: HudaColors.gold, width: 1.6),
        ),
        labelStyle: TextStyle(color: HudaColors.muted),
      ),
      progressIndicatorTheme: ProgressIndicatorThemeData(color: HudaColors.gold),
      iconTheme: IconThemeData(color: HudaColors.foreground),
      dropdownMenuTheme: DropdownMenuThemeData(
        menuStyle: MenuStyle(
          backgroundColor: WidgetStatePropertyAll(HudaColors.card),
          surfaceTintColor: const WidgetStatePropertyAll(Colors.transparent),
          shape: WidgetStatePropertyAll(
            RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(14),
              side: BorderSide(color: HudaColors.gold.withValues(alpha: 0.3)),
            ),
          ),
        ),
      ),
    );
  }

  /// Display font for headings, mirrors web's Cormorant Garamond via --font-display.
  static TextStyle display({double size = 28, FontWeight weight = FontWeight.w600, Color? color}) =>
      GoogleFonts.cormorantGaramond(fontSize: size, fontWeight: weight, color: color ?? HudaColors.foreground);

  /// Arabic text, mirrors web's Amiri via --font-amiri.
  static TextStyle arabic({double size = 26, Color? color}) =>
      GoogleFonts.amiri(fontSize: size, color: color ?? HudaColors.foreground, height: 2.1);

  /// The bordered, gently-shadowed card look used throughout
  /// (mirrors web's `.surface` class in globals.css).
  static BoxDecoration get surface => BoxDecoration(
        color: HudaColors.card,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: HudaColors.gold.withValues(alpha: 0.25)),
        boxShadow: [
          BoxShadow(
            color: HudaColors.stroke.withValues(alpha: 0.5),
            blurRadius: 18,
            offset: const Offset(0, 8),
          ),
        ],
      );

  /// Gradient used behind the hero (next-prayer card, etc.) — deep tone fading
  /// to near-black, matching the web app's --hero token treatment. Colors
  /// come from the active era's palette, so the hero re-themes with everything
  /// else.
  static BoxDecoration get heroSurface => BoxDecoration(
        borderRadius: BorderRadius.circular(24),
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: [HudaColors.hero, HudaColors.heroDeep],
        ),
        boxShadow: [
          BoxShadow(
            color: HudaColors.heroDeep.withValues(alpha: 0.45),
            blurRadius: 24,
            offset: const Offset(0, 12),
          ),
        ],
      );
}
