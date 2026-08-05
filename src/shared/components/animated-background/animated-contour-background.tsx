import React, { useEffect } from 'react';
import { Dimensions, Platform, StyleSheet, View } from 'react-native';
import { Canvas, Group, Skia, Path as SkiaPath } from '@shopify/react-native-skia';
import Animated, {
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Defs, RadialGradient, Stop, Path as SvgPath } from 'react-native-svg';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Wrap Circle for Reanimated compatibility
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export interface AnimatedContourBackgroundProps {
  intensity?: number;
  opacity?: number;
  speed?: number;
  accentColor?: string;
  children?: React.ReactNode;
}

// Safely check if Skia is initialized and platform is not web (web uses Svg fallback)
const isSkiaAvailable =
  Platform.OS !== 'web' &&
  typeof Skia !== 'undefined' &&
  Skia !== null &&
  typeof Skia.Path !== 'undefined';

export function AnimatedContourBackground({
  intensity = 1.0,
  opacity = 0.06,
  speed = 1.0,
  accentColor = '#10B981',
  children,
}: AnimatedContourBackgroundProps): React.ReactElement {
  // Shared values for Layer 1 (Back, slowest)
  const translateY1 = useSharedValue(0);
  const translateX1 = useSharedValue(0);
  const rotation1 = useSharedValue(0);

  // Shared values for Layer 2 (Middle, normal)
  const translateY2 = useSharedValue(0);
  const translateX2 = useSharedValue(0);
  const rotation2 = useSharedValue(0);

  // Shared values for Layer 3 (Front, fastest)
  const translateY3 = useSharedValue(0);
  const translateX3 = useSharedValue(0);
  const rotation3 = useSharedValue(0);

  // Floating light fog particles
  const p1X = useSharedValue(SCREEN_WIDTH * 0.2);
  const p1Y = useSharedValue(SCREEN_HEIGHT * 0.25);
  const p2X = useSharedValue(SCREEN_WIDTH * 0.85);
  const p2Y = useSharedValue(SCREEN_HEIGHT * 0.45);
  const p3X = useSharedValue(SCREEN_WIDTH * 0.35);
  const p3Y = useSharedValue(SCREEN_HEIGHT * 0.75);

  useEffect(() => {
    const d1 = Math.round(24000 / speed);
    const d2 = Math.round(18000 / speed);
    const d3 = Math.round(12000 / speed);

    // Layer 1 Animation Loops
    translateY1.value = withRepeat(
      withSequence(withTiming(15, { duration: d1 }), withTiming(-15, { duration: d1 })),
      -1,
      true,
    );
    translateX1.value = withRepeat(
      withSequence(withTiming(-10, { duration: d1 }), withTiming(10, { duration: d1 })),
      -1,
      true,
    );
    rotation1.value = withRepeat(
      withSequence(withTiming(0.8, { duration: d1 }), withTiming(-0.8, { duration: d1 })),
      -1,
      true,
    );

    // Layer 2 Animation Loops
    translateY2.value = withRepeat(
      withSequence(withTiming(-20, { duration: d2 }), withTiming(20, { duration: d2 })),
      -1,
      true,
    );
    translateX2.value = withRepeat(
      withSequence(withTiming(15, { duration: d2 }), withTiming(-15, { duration: d2 })),
      -1,
      true,
    );
    rotation2.value = withRepeat(
      withSequence(withTiming(-1.2, { duration: d2 }), withTiming(1.2, { duration: d2 })),
      -1,
      true,
    );

    // Layer 3 Animation Loops
    translateY3.value = withRepeat(
      withSequence(withTiming(25, { duration: d3 }), withTiming(-25, { duration: d3 })),
      -1,
      true,
    );
    translateX3.value = withRepeat(
      withSequence(withTiming(-20, { duration: d3 }), withTiming(20, { duration: d3 })),
      -1,
      true,
    );
    rotation3.value = withRepeat(
      withSequence(withTiming(1.8, { duration: d3 }), withTiming(-1.8, { duration: d3 })),
      -1,
      true,
    );

    // Fog Particles Loops (very slow drifting)
    p1X.value = withRepeat(
      withSequence(
        withTiming(SCREEN_WIDTH * 0.45, { duration: 16000 }),
        withTiming(SCREEN_WIDTH * 0.15, { duration: 16000 }),
      ),
      -1,
      true,
    );
    p1Y.value = withRepeat(
      withSequence(
        withTiming(SCREEN_HEIGHT * 0.35, { duration: 20000 }),
        withTiming(SCREEN_HEIGHT * 0.2, { duration: 20000 }),
      ),
      -1,
      true,
    );

    p2X.value = withRepeat(
      withSequence(
        withTiming(SCREEN_WIDTH * 0.65, { duration: 22000 }),
        withTiming(SCREEN_WIDTH * 0.85, { duration: 22000 }),
      ),
      -1,
      true,
    );
    p2Y.value = withRepeat(
      withSequence(
        withTiming(SCREEN_HEIGHT * 0.3, { duration: 16000 }),
        withTiming(SCREEN_HEIGHT * 0.5, { duration: 16000 }),
      ),
      -1,
      true,
    );

    p3X.value = withRepeat(
      withSequence(
        withTiming(SCREEN_WIDTH * 0.6, { duration: 14000 }),
        withTiming(SCREEN_WIDTH * 0.3, { duration: 14000 }),
      ),
      -1,
      true,
    );
    p3Y.value = withRepeat(
      withSequence(
        withTiming(SCREEN_HEIGHT * 0.6, { duration: 18000 }),
        withTiming(SCREEN_HEIGHT * 0.8, { duration: 18000 }),
      ),
      -1,
      true,
    );
  }, [
    speed,
    p1X,
    p1Y,
    p2X,
    p2Y,
    p3X,
    p3Y,
    translateX1,
    translateX2,
    translateX3,
    translateY1,
    translateY2,
    translateY3,
    rotation1,
    rotation2,
    rotation3,
  ]);

  // Reanimated style transforms per layer
  const animStyle1 = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY1.value * intensity },
      { translateX: translateX1.value * intensity },
      { rotate: `${rotation1.value * intensity}deg` },
    ],
  }));

  const animStyle2 = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY2.value * intensity },
      { translateX: translateX2.value * intensity },
      { rotate: `${rotation2.value * intensity}deg` },
    ],
  }));

  const animStyle3 = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY3.value * intensity },
      { translateX: translateX3.value * intensity },
      { rotate: `${rotation3.value * intensity}deg` },
    ],
  }));

  // Define static wave offsets
  const l1Offset = [
    { y: SCREEN_HEIGHT * 0.25, amp: 20 },
    { y: SCREEN_HEIGHT * 0.55, amp: 25 },
    { y: SCREEN_HEIGHT * 0.85, amp: 18 },
  ];

  const l2Offset = [
    { y: SCREEN_HEIGHT * 0.15, amp: 30 },
    { y: SCREEN_HEIGHT * 0.45, amp: 35 },
    { y: SCREEN_HEIGHT * 0.75, amp: 28 },
  ];

  const l3Offset = [
    { y: SCREEN_HEIGHT * 0.35, amp: 40 },
    { y: SCREEN_HEIGHT * 0.65, amp: 45 },
  ];

  // Helper to build a clean SVG Bezier path for the wave layers on web
  const createContourPathSvg = (yOffset: number, amplitude: number) => {
    'worklet';
    const steps = 8;
    const stepWidth = (SCREEN_WIDTH * 1.4) / steps;
    const startX = -SCREEN_WIDTH * 0.2;
    let d = `M ${startX} ${yOffset}`;

    for (let i = 1; i <= steps; i++) {
      const x1 = startX + (i - 0.5) * stepWidth;
      const y1 = yOffset + (i % 2 === 0 ? amplitude : -amplitude);
      const x2 = startX + i * stepWidth;
      const y2 = yOffset;
      d += ` Q ${x1} ${y1}, ${x2} ${y2}`;
    }
    return d;
  };

  // Helper to build a Skia Path object on native platforms
  const createContourPathSkia = (yOffset: number, amplitude: number) => {
    'worklet';
    if (!isSkiaAvailable) return null;
    const steps = 8;
    const stepWidth = (SCREEN_WIDTH * 1.4) / steps;
    const startX = -SCREEN_WIDTH * 0.2;

    const path = Skia.Path.Make();
    path.moveTo(startX, yOffset);

    for (let i = 1; i <= steps; i++) {
      const x1 = startX + (i - 0.5) * stepWidth;
      const y1 = yOffset + (i % 2 === 0 ? amplitude : -amplitude);
      const x2 = startX + i * stepWidth;
      const y2 = yOffset;
      path.quadTo(x1, y1, x2, y2);
    }
    return path;
  };

  const p1Props = useAnimatedProps(() => {
    return {
      cx: p1X.value,
      cy: p1Y.value,
    };
  });

  const p2Props = useAnimatedProps(() => {
    return {
      cx: p2X.value,
      cy: p2Y.value,
    };
  });

  const p3Props = useAnimatedProps(() => {
    return {
      cx: p3X.value,
      cy: p3Y.value,
    };
  });

  return (
    <View style={styles.container}>
      {/* Layer 1: Slowest Background Paths */}
      <Animated.View style={[styles.canvasWrapper, animStyle1]}>
        {isSkiaAvailable ? (
          <Canvas style={styles.canvas}>
            <Group opacity={opacity * 0.4}>
              {l1Offset.map((o, index) => {
                const path = createContourPathSkia(o.y, o.amp);
                if (!path) return null;
                return (
                  <SkiaPath
                    key={`sk1-${index}`}
                    path={path}
                    color={accentColor}
                    style="stroke"
                    strokeWidth={1.0}
                    strokeCap="round"
                    strokeJoin="round"
                  />
                );
              })}
            </Group>
          </Canvas>
        ) : (
          <Svg style={styles.svgCanvas}>
            {l1Offset.map((o, index) => (
              <SvgPath
                key={`svg1-${index}`}
                d={createContourPathSvg(o.y, o.amp)}
                stroke={accentColor}
                strokeWidth={1.0}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                opacity={opacity * 0.4}
              />
            ))}
          </Svg>
        )}
      </Animated.View>

      {/* Layer 2: Medium Midground Paths */}
      <Animated.View style={[styles.canvasWrapper, animStyle2]}>
        {isSkiaAvailable ? (
          <Canvas style={styles.canvas}>
            <Group opacity={opacity * 0.7}>
              {l2Offset.map((o, index) => {
                const path = createContourPathSkia(o.y, o.amp);
                if (!path) return null;
                return (
                  <SkiaPath
                    key={`sk2-${index}`}
                    path={path}
                    color={accentColor}
                    style="stroke"
                    strokeWidth={1.0}
                    strokeCap="round"
                    strokeJoin="round"
                  />
                );
              })}
            </Group>
          </Canvas>
        ) : (
          <Svg style={styles.svgCanvas}>
            {l2Offset.map((o, index) => (
              <SvgPath
                key={`svg2-${index}`}
                d={createContourPathSvg(o.y, o.amp)}
                stroke={accentColor}
                strokeWidth={1.0}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                opacity={opacity * 0.7}
              />
            ))}
          </Svg>
        )}
      </Animated.View>

      {/* Layer 3: Frontmost Paths */}
      <Animated.View style={[styles.canvasWrapper, animStyle3]}>
        {isSkiaAvailable ? (
          <Canvas style={styles.canvas}>
            <Group opacity={opacity * 1.0}>
              {l3Offset.map((o, index) => {
                const path = createContourPathSkia(o.y, o.amp);
                if (!path) return null;
                return (
                  <SkiaPath
                    key={`sk3-${index}`}
                    path={path}
                    color={accentColor}
                    style="stroke"
                    strokeWidth={1.2}
                    strokeCap="round"
                    strokeJoin="round"
                  />
                );
              })}
            </Group>
          </Canvas>
        ) : (
          <Svg style={styles.svgCanvas}>
            {l3Offset.map((o, index) => (
              <SvgPath
                key={`svg3-${index}`}
                d={createContourPathSvg(o.y, o.amp)}
                stroke={accentColor}
                strokeWidth={1.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                opacity={opacity * 1.0}
              />
            ))}
          </Svg>
        )}
      </Animated.View>

      {/* Subtle floating fog/light particles */}
      <View style={[StyleSheet.absoluteFill, { zIndex: 0, opacity: 0.25 }]} pointerEvents="none">
        <Svg width="100%" height="100%">
          <Defs>
            <RadialGradient id="fogGlow1" cx="50%" cy="50%" rx="50%" ry="50%">
              <Stop offset="0%" stopColor="#10B981" stopOpacity="0.25" />
              <Stop offset="100%" stopColor="#10B981" stopOpacity="0" />
            </RadialGradient>
            <RadialGradient id="fogGlow2" cx="50%" cy="50%" rx="50%" ry="50%">
              <Stop offset="0%" stopColor="#F59E0B" stopOpacity="0.2" />
              <Stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </RadialGradient>
            <RadialGradient id="fogGlow3" cx="50%" cy="50%" rx="50%" ry="50%">
              <Stop offset="0%" stopColor="#38BDF8" stopOpacity="0.2" />
              <Stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <AnimatedCircle r={120} fill="url(#fogGlow1)" animatedProps={p1Props} />
          <AnimatedCircle r={160} fill="url(#fogGlow2)" animatedProps={p2Props} />
          <AnimatedCircle r={100} fill="url(#fogGlow3)" animatedProps={p3Props} />
        </Svg>
      </View>

      {/* Foreground Screen Content */}
      <View style={styles.contentContainer}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F1216',
    position: 'relative',
  },
  canvasWrapper: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
  },
  canvas: {
    width: SCREEN_WIDTH * 1.4,
    height: SCREEN_HEIGHT * 1.2,
    marginLeft: -SCREEN_WIDTH * 0.2,
    marginTop: -SCREEN_HEIGHT * 0.1,
  },
  svgCanvas: {
    width: '100%',
    height: '100%',
  },
  contentContainer: {
    flex: 1,
    zIndex: 1,
  },
});
