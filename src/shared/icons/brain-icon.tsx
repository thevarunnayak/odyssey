import React from 'react';
import Svg, { Path } from 'react-native-svg';

interface IconProps {
  size?: number;
  color?: string;
}

export function BrainIcon({ size = 18, color = '#10B981' }: IconProps): React.ReactElement {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9.5 2A2.5 2.5 0 0 0 7 4.5v.5A3.5 3.5 0 0 0 4 8.5V9a3 3 0 0 0 0 6v.5a3.5 3.5 0 0 0 3.5 3.5h.5A2.5 2.5 0 0 0 10.5 22M14.5 2A2.5 2.5 0 0 1 17 4.5v.5A3.5 3.5 0 0 1 20 8.5V9a3 3 0 0 1 0 6v.5a3.5 3.5 0 0 1-3.5 3.5h-.5A2.5 2.5 0 0 1 13.5 22M12 2v20"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
