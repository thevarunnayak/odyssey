import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

interface NavIconProps {
  color?: string;
  size?: number;
}

export function NavAdventureIcon({
  color = '#64748B',
  size = 22,
}: NavIconProps): React.ReactElement {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Mountain Peak & Quest Flag */}
      <Path
        d="M3 20l7.2-12.8a1 1 0 011.6 0L19 20H3z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M13 14l3.5-6L20 14"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="2 2"
      />
      <Circle cx="12" cy="7" r="1.5" fill={color} />
      <Path d="M12 20v-4" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}
