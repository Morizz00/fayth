import { useMemo } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { withAlpha } from '../theme/color';
import { usePalette } from '../theme/useThemeStore';

const TILE = 56;

/** An 8-point star motif, tiled low-opacity behind scroll content — breaks
 * up the flat background color without hurting text legibility. Tinted
 * with the active era's stroke color so it stays on-brand per theme. */
function Star({ color }: { color: string }) {
  const r = TILE / 2;
  const cx = r;
  const cy = r;
  const outer = r * 0.9;
  const inner = r * 0.38;
  const points: string[] = [];
  for (let i = 0; i < 16; i++) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = (Math.PI / 8) * i - Math.PI / 2;
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);
    points.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }
  return (
    <Svg width={TILE} height={TILE} viewBox={`0 0 ${TILE} ${TILE}`}>
      <Path d={`M${points.join(' L')} Z`} fill={color} />
    </Svg>
  );
}

export function PatternBackground() {
  const p = usePalette();
  const { width, height } = useWindowDimensions();
  const color = withAlpha(p.stroke, 0.35);

  const { cols, rows } = useMemo(
    () => ({ cols: Math.ceil(width / TILE) + 1, rows: Math.ceil(height / TILE) + 1 }),
    [width, height]
  );

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {Array.from({ length: rows }).map((_, row) => (
        <View key={row} style={{ flexDirection: 'row' }}>
          {Array.from({ length: cols }).map((_, col) => (
            <Star key={col} color={color} />
          ))}
        </View>
      ))}
    </View>
  );
}
