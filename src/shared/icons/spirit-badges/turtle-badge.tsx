import React from 'react';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

interface BadgeProps {
  size?: number;
}

export function TurtleBadge({ size = 80 }: BadgeProps): React.ReactElement {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <Defs>
        <LinearGradient id="emeraldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#6EE7B7" />
          <Stop offset="50%" stopColor="#10B981" />
          <Stop offset="100%" stopColor="#047857" />
        </LinearGradient>
      </Defs>
      <Circle cx="50" cy="50" r="46" stroke="url(#emeraldGrad)" strokeWidth="5" fill="none" />
      <Circle cx="50" cy="50" r="41" stroke="#10B981" strokeWidth="1.5" fill="none" />
      <Path
        d="M50 26l14 8v16l-14 8-14-8V34l14-8zM50 26v32M36 34l28 16M64 34L36 50M50 58v16M26 62l10-4M74 62l-10-4"
        stroke="url(#emeraldGrad)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
