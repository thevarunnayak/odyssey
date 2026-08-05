import React, { useEffect } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Constants from 'expo-constants';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { useAppFonts } from '@/core/theme/font-loader';
import { t } from '@/shared/i18n';
import { CompassIcon } from '@/shared/icons/compass-icon';

const BG_LINEART = require('../../../assets/images/branding/odyssey-bg-lineart.png');
const APP_VERSION = Constants.expoConfig?.version ?? '1.0.0';

export function SplashScreen(): React.ReactElement {
  const [fontsLoaded] = useAppFonts();

  // Animation Shared Values
  const screenOpacity = useSharedValue(0);
  const compassOpacity = useSharedValue(0);
  const compassScale = useSharedValue(0.92);
  const compassRotation = useSharedValue(0);
  const glowPulse = useSharedValue(0.2);

  const brandOpacity = useSharedValue(0);
  const brandTranslateY = useSharedValue(18);

  const taglineOpacity = useSharedValue(0);
  const journeyProgress = useSharedValue(0);

  useEffect(() => {
    // 1. Fade in screen container
    screenOpacity.value = withTiming(1, { duration: 800 });

    // 2. Fade in & scale compass
    compassOpacity.value = withDelay(
      300,
      withTiming(1, { duration: 1200, easing: Easing.out(Easing.quad) }),
    );
    compassScale.value = withDelay(
      300,
      withTiming(1, { duration: 1400, easing: Easing.out(Easing.quad) }),
    );

    // 3. Smooth luxury-watch 360° rotation over 7 seconds
    compassRotation.value = withDelay(
      400,
      withTiming(360, {
        duration: 7000,
        easing: Easing.bezier(0.25, 0.1, 0.25, 1),
      }),
    );

    // 4. Subtle Teal Glow Pulse
    glowPulse.value = withDelay(
      1200,
      withRepeat(
        withSequence(
          withTiming(0.65, { duration: 2000, easing: Easing.inOut(Easing.quad) }),
          withTiming(0.2, { duration: 2000, easing: Easing.inOut(Easing.quad) }),
        ),
        -1,
        true,
      ),
    );

    // 5. Brand text fades upward
    brandOpacity.value = withDelay(
      1600,
      withTiming(1, { duration: 1000, easing: Easing.out(Easing.quad) }),
    );
    brandTranslateY.value = withDelay(
      1600,
      withTiming(0, { duration: 1000, easing: Easing.out(Easing.quad) }),
    );

    // 6. Tagline appears
    taglineOpacity.value = withDelay(
      2200,
      withTiming(1, { duration: 1000, easing: Easing.out(Easing.quad) }),
    );

    // 7. Journey route progress line fills smoothly
    journeyProgress.value = withDelay(
      2800,
      withTiming(1, { duration: 3800, easing: Easing.bezier(0.4, 0, 0.2, 1) }),
    );
  }, [
    brandOpacity,
    brandTranslateY,
    compassOpacity,
    compassRotation,
    compassScale,
    glowPulse,
    journeyProgress,
    screenOpacity,
    taglineOpacity,
  ]);

  // Animated Styles
  const containerStyle = useAnimatedStyle(() => ({
    opacity: screenOpacity.value,
  }));

  const compassStyle = useAnimatedStyle(() => ({
    opacity: compassOpacity.value,
    transform: [{ scale: compassScale.value }, { rotate: `${compassRotation.value}deg` }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowPulse.value,
  }));

  const brandStyle = useAnimatedStyle(() => ({
    opacity: brandOpacity.value,
    transform: [{ translateY: brandTranslateY.value }],
  }));

  const taglineStyle = useAnimatedStyle(() => ({
    opacity: taglineOpacity.value,
  }));

  const progressLineStyle = useAnimatedStyle(() => ({
    width: `${interpolate(journeyProgress.value, [0, 1], [0, 100])}%`,
  }));

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      {/* Background Line-Art Atmosphere Layer (25% Opacity) */}
      <Image source={BG_LINEART} style={styles.backgroundImage} resizeMode="cover" />
      <View style={styles.darkOverlay} />

      {/* Main Content Container (Extremely Minimal & Centered) */}
      <View style={styles.content}>
        {/* Animated Compass with Subtle Ambient Teal Glow */}
        <View style={styles.compassWrapper}>
          <Animated.View style={[styles.glowBackdrop, glowStyle]} />
          <Animated.View style={compassStyle}>
            <CompassIcon size={130} color="#F8FAFC" accentColor="#10B981" />
          </Animated.View>
        </View>

        {/* Brand Name (Cinzel Font, Brand Only) */}
        <Animated.View style={[styles.brandContainer, brandStyle]}>
          <Text style={[styles.brandTitle, fontsLoaded && styles.cinzelFont]}>
            {t('splash.brandName')}
          </Text>
        </Animated.View>

        {/* Tagline (Plus Jakarta Sans Application UI Font) */}
        <Animated.View style={taglineStyle}>
          <Text style={[styles.taglineText, fontsLoaded && styles.jakartaFont]}>
            {t('splash.tagline')}
          </Text>
        </Animated.View>

        {/* Journey Progress Indicator (Glowing Route Line) */}
        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressFill, progressLineStyle]} />
        </View>
      </View>

      {/* Dynamic App Version Display (Bottom Center Thin Text) */}
      <Animated.View style={[styles.versionContainer, taglineStyle]}>
        <Text style={[styles.versionText, fontsLoaded && styles.jakartaFont]}>v{APP_VERSION}</Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0D0E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backgroundImage: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
    opacity: 0.25,
  },
  darkOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#0B0D0E',
    opacity: 0.1,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    zIndex: 10,
  },
  compassWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
    position: 'relative',
  },
  glowBackdrop: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: '#14B8A6',
    shadowColor: '#14B8A6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 30,
    elevation: 8,
  },
  brandContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  brandTitle: {
    color: '#F8FAFC',
    fontSize: 38,
    fontWeight: '700',
    letterSpacing: 8,
    textAlign: 'center',
  },
  cinzelFont: {
    fontFamily: 'Cinzel_Bold',
  },
  taglineText: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '400',
    letterSpacing: 0.5,
    textAlign: 'center',
    marginBottom: 48,
  },
  jakartaFont: {
    fontFamily: 'PlusJakartaSans',
  },
  progressTrack: {
    width: 160,
    height: 2,
    backgroundColor: '#1A1E23',
    borderRadius: 1,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 1,
    shadowColor: '#14B8A6',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 4,
  },
  versionContainer: {
    position: 'absolute',
    bottom: 40,
    alignItems: 'center',
  },
  versionText: {
    color: '#68778D',
    fontSize: 11,
    fontWeight: '300',
    letterSpacing: 1.5,
  },
});
