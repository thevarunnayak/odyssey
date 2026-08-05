import React from 'react';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

interface BadgeProps {
  size?: number;
}

export function DeerBadge({ size = 80 }: BadgeProps): React.ReactElement {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <Defs>
        <LinearGradient id="roseGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#FDA4AF" />
          <Stop offset="50%" stopColor="#F43F5E" />
          <Stop offset="100%" stopColor="#9F1239" />
        </LinearGradient>
      </Defs>
      <Circle cx="50" cy="50" r="46" stroke="url(#roseGoldGrad)" strokeWidth="5" fill="none" />
      <Circle cx="50" cy="50" r="41" stroke="#F43F5E" strokeWidth="1.5" fill="none" />
      <Path
        d="M50 72L42 54l-12-6 8-16M50 72l8-18 12-6-8-16M42 54v-8M58 54v-8M30 32l-6-6M70 32l6-6"
        stroke="url(#roseGoldGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
