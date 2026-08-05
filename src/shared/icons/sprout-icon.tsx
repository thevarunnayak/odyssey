import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface IconProps {
  size?: number;
  color?: string;
}

export function SproutIcon({ size = 22, color = '#10B981' }: IconProps): React.ReactElement {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 21V11M12 11C12 7 9 4 4 4C4 9 7 12 12 12M12 11C12 7.5 15.5 4.5 20.5 4.5C20.5 9.5 17 12 12 12"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
