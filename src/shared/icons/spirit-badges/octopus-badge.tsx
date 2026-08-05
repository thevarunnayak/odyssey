import React from 'react';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

interface BadgeProps {
  size?: number;
}

export function OctopusBadge({ size = 80 }: BadgeProps): React.ReactElement {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <Defs>
        <LinearGradient id="purpleTitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#C084FC" />
          <Stop offset="50%" stopColor="#9333EA" />
          <Stop offset="100%" stopColor="#581C87" />
        </LinearGradient>
      </Defs>
      <Circle cx="50" cy="50" r="46" stroke="url(#purpleTitGrad)" strokeWidth="5" fill="none" />
      <Circle cx="50" cy="50" r="41" stroke="#9333EA" strokeWidth="1.5" fill="none" />
      <Circle cx="50" cy="40" r="14" stroke="url(#purpleTitGrad)" strokeWidth="3.5" fill="none" />
      <Path
        d="M36 50c-6 10-10 18-2 22M44 54c-2 10-4 18 4 18M56 54c2 10 4 18-4 18M64 50c6 10 10 18 2 22"
        stroke="url(#purpleTitGrad)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </Svg>
  );
}
