import React from 'react';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

interface BadgeProps {
  size?: number;
}

export function OwlBadge({ size = 80 }: BadgeProps): React.ReactElement {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <Defs>
        <LinearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#FDE047" />
          <Stop offset="40%" stopColor="#F59E0B" />
          <Stop offset="70%" stopColor="#D97706" />
          <Stop offset="100%" stopColor="#78350F" />
        </LinearGradient>
        <LinearGradient id="goldRim" x1="0%" y1="100%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor="#FEF08A" />
          <Stop offset="50%" stopColor="#F59E0B" />
          <Stop offset="100%" stopColor="#451A03" />
        </LinearGradient>
      </Defs>
      <Circle cx="50" cy="50" r="46" stroke="url(#goldRim)" strokeWidth="5" fill="none" />
      <Circle cx="50" cy="50" r="41" stroke="#78350F" strokeWidth="1.5" fill="none" />
      {/* Owl Eyes & Beak */}
      <Circle cx="38" cy="46" r="10" stroke="url(#goldGradient)" strokeWidth="3.5" />
      <Circle cx="62" cy="46" r="10" stroke="url(#goldGradient)" strokeWidth="3.5" />
      <Path
        d="M50 48l-4 8h8l-4-8zM30 68c8-4 12 4 20 4s12-8 20-4"
        stroke="url(#goldGradient)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </Svg>
  );
}
