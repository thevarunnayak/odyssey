import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface IconProps {
  size?: number;
  color?: string;
}

export function SwordsIcon({ size = 22, color = '#10B981' }: IconProps): React.ReactElement {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M14.5 17.5L3 6V3h3l11.5 11.5M13 19l2 2M19 13l2 2M9.5 17.5L21 6V3h-3L6.5 14.5M5 13l-2 2M11 19l-2 2"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
