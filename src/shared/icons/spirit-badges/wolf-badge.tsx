import React from 'react';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

interface BadgeProps {
  size?: number;
}

export function WolfBadge({ size = 80 }: BadgeProps): React.ReactElement {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <Defs>
        <LinearGradient id="silverGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#CBD5E1" />
          <Stop offset="40%" stopColor="#94A3B8" />
          <Stop offset="70%" stopColor="#64748B" />
          <Stop offset="100%" stopColor="#334155" />
        </LinearGradient>
        <LinearGradient id="silverRim" x1="0%" y1="100%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor="#F8FAFC" />
          <Stop offset="50%" stopColor="#94A3B8" />
          <Stop offset="100%" stopColor="#1E293B" />
        </LinearGradient>
      </Defs>
      {/* Outer Metallic Rim */}
      <Circle cx="50" cy="50" r="46" stroke="url(#silverRim)" strokeWidth="5" fill="none" />
      <Circle cx="50" cy="50" r="41" stroke="#334155" strokeWidth="1.5" fill="none" />
      {/* Inner Metallic Embossed Wolf Portrait */}
      <Path
        d="M36 68L30 52l12-16 8 8 8-8 12 16-6 16-14 4-14-4zM38 48l12 12 12-12M50 32v28"
        stroke="url(#silverGradient)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
