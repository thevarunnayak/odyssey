import React from 'react';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

interface BadgeProps {
  size?: number;
}

export function LionBadge({ size = 80 }: BadgeProps): React.ReactElement {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <Defs>
        <LinearGradient id="royalGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#FEF08A" />
          <Stop offset="40%" stopColor="#EAB308" />
          <Stop offset="70%" stopColor="#CA8A04" />
          <Stop offset="100%" stopColor="#854D0E" />
        </LinearGradient>
      </Defs>
      <Circle cx="50" cy="50" r="46" stroke="url(#royalGoldGrad)" strokeWidth="5" fill="none" />
      <Circle cx="50" cy="50" r="41" stroke="#854D0E" strokeWidth="1.5" fill="none" />
      <Path
        d="M50 28l-8 10-12-4 6 12-10 6 12 6-4 12 12-6 4 10 4-10 12 6-4-12 12-6-10-6 6-12-12 4-8-10z"
        stroke="url(#royalGoldGrad)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
