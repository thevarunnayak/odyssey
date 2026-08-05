import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

interface NavIconProps {
  color?: string;
  size?: number;
}

export function NavProfileIcon({ color = '#64748B', size = 22 }: NavIconProps): React.ReactElement {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Shield Crest Frame */}
      <Path
        d="M12 3l8 3.5v5c0 5.2-3.4 9.9-8 11.5-4.6-1.6-8-6.3-8-11.5v-5L12 3z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* User Avatar Circle & Arc inside Shield */}
      <Circle cx="12" cy="10" r="3" stroke={color} strokeWidth="1.8" />
      <Path d="M8 17a4 4 0 018 0" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </Svg>
  );
}
