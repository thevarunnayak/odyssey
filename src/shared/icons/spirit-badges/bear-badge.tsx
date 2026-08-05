import React from 'react';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';

interface BadgeProps {
  size?: number;
}

export function BearBadge({ size = 80 }: BadgeProps): React.ReactElement {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <Defs>
        <LinearGradient id="darkBronzeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#D97706" />
          <Stop offset="50%" stopColor="#92400E" />
          <Stop offset="100%" stopColor="#451A03" />
        </LinearGradient>
      </Defs>
      <Circle cx="50" cy="50" r="46" stroke="url(#darkBronzeGrad)" strokeWidth="5" fill="none" />
      <Circle cx="50" cy="50" r="41" stroke="#92400E" strokeWidth="1.5" fill="none" />
      <Circle cx="32" cy="34" r="8" stroke="url(#darkBronzeGrad)" strokeWidth="3" />
      <Circle cx="68" cy="34" r="8" stroke="url(#darkBronzeGrad)" strokeWidth="3" />
      <Path
        d="M26 54c0-14 10-24 24-24s24 10 24 24v14H26V54zM42 58h16M50 58v8"
        stroke="url(#darkBronzeGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
