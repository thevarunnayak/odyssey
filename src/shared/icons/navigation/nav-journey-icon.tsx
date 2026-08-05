import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

interface NavIconProps {
  color?: string;
  size?: number;
}

export function NavJourneyIcon({ color = '#64748B', size = 22 }: NavIconProps): React.ReactElement {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Folded Map Canvas */}
      <Path
        d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner Journey Path Timeline */}
      <Path
        d="M9 3v15M15 6v15"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="2 2"
      />
      <Circle cx="9" cy="10" r="1.5" fill={color} />
      <Circle cx="15" cy="14" r="1.5" fill={color} />
    </Svg>
  );
}
