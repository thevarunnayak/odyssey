import React from 'react';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

interface BadgeProps {
  size?: number;
}

export function FoxBadge({ size = 80 }: BadgeProps): React.ReactElement {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <Defs>
        <LinearGradient id="copperGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#FB923C" />
          <Stop offset="40%" stopColor="#EA580C" />
          <Stop offset="70%" stopColor="#C2410C" />
          <Stop offset="100%" stopColor="#7C2D12" />
        </LinearGradient>
        <LinearGradient id="copperRim" x1="0%" y1="100%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor="#FFEDD5" />
          <Stop offset="50%" stopColor="#EA580C" />
          <Stop offset="100%" stopColor="#431407" />
        </LinearGradient>
      </Defs>
      <Circle cx="50" cy="50" r="46" stroke="url(#copperRim)" strokeWidth="5" fill="none" />
      <Circle cx="50" cy="50" r="41" stroke="#7C2D12" strokeWidth="1.5" fill="none" />
      <Path
        d="M26 34l12 24L50 72l12-14 12-24-18 6-6-8-6 8-18-6zM50 48v24"
        stroke="url(#copperGradient)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
