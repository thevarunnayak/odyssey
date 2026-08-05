import React from 'react';
import Svg, { Circle, Line, Path } from 'react-native-svg';

interface CompassIconProps {
  size?: number;
  color?: string;
  accentColor?: string;
}

/**
 * Odyssey Modern Explorer Custom Logo Icon
 * Premium, ultra-clean geometric compass rose design inspired by Apple x Nat Geo.
 */
export function CompassIcon({
  size = 120,
  color = '#F8FAFC',
  accentColor = '#10B981',
}: CompassIconProps): React.ReactElement {
  return (
    <Svg width={size} height={size} viewBox="0 0 200 200" fill="none">
      {/* 1. Outer Precision Ring */}
      <Circle
        cx="100"
        cy="100"
        r="82"
        stroke={color}
        strokeWidth="2"
        strokeOpacity="0.3"
        fill="none"
      />
      <Circle
        cx="100"
        cy="100"
        r="74"
        stroke={color}
        strokeWidth="1.5"
        strokeOpacity="0.15"
        fill="none"
      />

      {/* 2. Cardinal Tick Marks */}
      {/* North Accent Tick */}
      <Line
        x1="100"
        y1="10"
        x2="100"
        y2="24"
        stroke={accentColor}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* East, South, West Ticks */}
      <Line
        x1="176"
        y1="100"
        x2="190"
        y2="100"
        stroke={color}
        strokeWidth="2.5"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />
      <Line
        x1="100"
        y1="176"
        x2="100"
        y2="190"
        stroke={color}
        strokeWidth="2.5"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />
      <Line
        x1="10"
        y1="100"
        x2="24"
        y2="100"
        stroke={color}
        strokeWidth="2.5"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />

      {/* 3. Secondary Diagonal Pointer Points (NE, SE, SW, NW) */}
      <Path
        d="M 100 100 L 132 68 L 100 84 L 68 68 Z"
        fill={color}
        fillOpacity="0.08"
        stroke={color}
        strokeWidth="1"
        strokeOpacity="0.2"
      />
      <Path
        d="M 100 100 L 132 132 L 100 116 L 68 132 Z"
        fill={color}
        fillOpacity="0.08"
        stroke={color}
        strokeWidth="1"
        strokeOpacity="0.2"
      />

      {/* 4. Primary Compass Rose - Faceted Star */}
      {/* North Pointer (Emerald Highlighted) */}
      <Path
        d="M 100 100 L 100 32 L 115 85 Z"
        fill={accentColor}
        fillOpacity="0.9"
        stroke={accentColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <Path
        d="M 100 100 L 100 32 L 85 85 Z"
        fill={accentColor}
        fillOpacity="0.45"
        stroke={accentColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* South Pointer */}
      <Path
        d="M 100 100 L 100 168 L 115 115 Z"
        fill={color}
        fillOpacity="0.3"
        stroke={color}
        strokeWidth="1.5"
        strokeOpacity="0.6"
        strokeLinejoin="round"
      />
      <Path
        d="M 100 100 L 100 168 L 85 115 Z"
        fill={color}
        fillOpacity="0.1"
        stroke={color}
        strokeWidth="1.5"
        strokeOpacity="0.6"
        strokeLinejoin="round"
      />

      {/* East Pointer */}
      <Path
        d="M 100 100 L 168 100 L 115 115 Z"
        fill={color}
        fillOpacity="0.35"
        stroke={color}
        strokeWidth="1.5"
        strokeOpacity="0.6"
        strokeLinejoin="round"
      />
      <Path
        d="M 100 100 L 168 100 L 115 85 Z"
        fill={color}
        fillOpacity="0.15"
        stroke={color}
        strokeWidth="1.5"
        strokeOpacity="0.6"
        strokeLinejoin="round"
      />

      {/* West Pointer */}
      <Path
        d="M 100 100 L 32 100 L 85 85 Z"
        fill={color}
        fillOpacity="0.35"
        stroke={color}
        strokeWidth="1.5"
        strokeOpacity="0.6"
        strokeLinejoin="round"
      />
      <Path
        d="M 100 100 L 32 100 L 85 115 Z"
        fill={color}
        fillOpacity="0.15"
        stroke={color}
        strokeWidth="1.5"
        strokeOpacity="0.6"
        strokeLinejoin="round"
      />

      {/* 5. Center Core Double Ring & Accent Pivot */}
      <Circle cx="100" cy="100" r="12" fill="#0B0D0E" stroke={accentColor} strokeWidth="2.5" />
      <Circle cx="100" cy="100" r="4" fill={accentColor} />
    </Svg>
  );
}
