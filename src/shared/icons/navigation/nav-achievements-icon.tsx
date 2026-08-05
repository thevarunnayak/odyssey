import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface NavIconProps {
  color?: string;
  size?: number;
}

export function NavAchievementsIcon({
  color = '#64748B',
  size = 22,
}: NavIconProps): React.ReactElement {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {/* Trophy Cup Frame */}
      <Path
        d="M6 3h12v6a6 6 0 01-12 0V3z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M6 6H4a2 2 0 00-2 2v1a3 3 0 003 3h1"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M18 6h2a2 2 0 012 2v1a3 3 0 01-3 3h-1"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M12 15v3M9 21h6"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Star Crest */}
      <Path
        d="M12 6l.8 1.6 1.8.3-1.3 1.2.3 1.8-1.6-.8-1.6.8.3-1.8-1.3-1.2 1.8-.3L12 6z"
        fill={color}
      />
    </Svg>
  );
}
