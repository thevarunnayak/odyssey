import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#121518',
    borderWidth: 1.5,
    borderColor: '#252B32',
    position: 'relative',
    width: '100%',
  },
  variantLarge: {
    height: 220,
  },
  variantMedium: {
    height: 170,
  },
  variantSmall: {
    height: 130,
  },
  containerSelected: {
    borderColor: '#10B981',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 6,
  },
  containerDisabled: {
    opacity: 0.5,
  },

  /* Image Background Layer */
  imageContainer: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },

  /* Dark Overlay for Text Readability */
  gradientOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(11, 13, 14, 0.65)',
  },
  gradientOverlaySelected: {
    backgroundColor: 'rgba(11, 13, 14, 0.45)',
  },

  /* Top Badge */
  badgeContainer: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    borderWidth: 1,
    borderColor: '#10B981',
    borderRadius: 9999,
    paddingHorizontal: 10,
    paddingVertical: 3,
    zIndex: 10,
  },
  badgeText: {
    color: '#10B981',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },

  /* Circular Selection Indicator (Top Right) */
  indicatorWrapper: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 10,
  },
  indicatorUnselected: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: 'rgba(248, 250, 252, 0.4)',
    backgroundColor: 'rgba(11, 13, 14, 0.4)',
  },
  indicatorSelected: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#10B981',
    borderWidth: 1.5,
    borderColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 6,
    elevation: 3,
  },

  /* Bottom Content Container */
  contentContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 14,
    zIndex: 10,
  },
  titleText: {
    color: '#F8FAFC',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.3,
    marginBottom: 2,
  },
  titleLarge: {
    fontSize: 18,
    marginBottom: 4,
  },
  titleSmall: {
    fontSize: 14,
    marginBottom: 0,
  },
  descriptionText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
  },
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
});
