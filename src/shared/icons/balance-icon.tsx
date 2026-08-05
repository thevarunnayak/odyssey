import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface IconProps {
  size?: number;
  color?: string;
}

export function BalanceIcon({ size = 22, color = '#10B981' }: IconProps): React.ReactElement {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 3v18M4 7h16M4 7l-2 6c0 2 2 3 4 3s4-1 4-3L8 7M16 7l-2 6c0 2 2 3 4 3s4-1 4-3l-2-6M8 21h8"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
