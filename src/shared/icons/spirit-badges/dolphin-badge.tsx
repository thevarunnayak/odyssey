import React from 'react';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

interface BadgeProps {
  size?: number;
}

export function DolphinBadge({ size = 80 }: BadgeProps): React.ReactElement {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <Defs>
        <LinearGradient id="sapphireGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#38BDF8" />
          <Stop offset="50%" stopColor="#0284C7" />
          <Stop offset="100%" stopColor="#075985" />
        </LinearGradient>
      </Defs>
      <Circle cx="50" cy="50" r="46" stroke="url(#sapphireGrad)" strokeWidth="5" fill="none" />
      <Circle cx="50" cy="50" r="41" stroke="#0284C7" strokeWidth="1.5" fill="none" />
      <Path
        d="M26 64c10-20 28-36 48-32-4 12-16 28-36 32l-12 4zM54 36l6-10M42 56l-8 10"
        stroke="url(#sapphireGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
