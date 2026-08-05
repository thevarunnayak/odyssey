import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
  },
  containerDisabled: {
    opacity: 0.5,
  },

  /* Big Hero Value Card Display */
  heroValueCard: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0B0D0E',
    borderWidth: 1.5,
    borderColor: '#10B981',
    borderRadius: 16,
    paddingHorizontal: 28,
    paddingVertical: 14,
    marginBottom: 24,
    minWidth: 150,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 5,
  },
  heroValueText: {
    color: '#10B981',
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.5,
  },

  /* Track Layer */
  trackContainer: {
    width: '100%',
    height: 48,
    justifyContent: 'center',
    position: 'relative',
    marginVertical: 4,
    cursor: 'pointer',
  },
  trackBackground: {
    width: '100%',
    height: 14,
    backgroundColor: '#1E242B',
    borderRadius: 7,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#252B32',
  },
  trackActiveFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 7,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 3,
  },

  /* Step Dots along Track */
  stepDotsRow: {
    position: 'absolute',
    left: 16,
    right: 16,
    top: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    pointerEvents: 'none',
    zIndex: 2,
  },
  stepDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#252B32',
  },
  stepDotActive: {
    backgroundColor: '#0B0D0E',
  },

  /* Draggable Thumb Handle */
  thumbWrapper: {
    position: 'absolute',
    top: 8,
    width: 32,
    height: 32,
    marginLeft: 0,
    borderRadius: 16,
    backgroundColor: '#F8FAFC',
    borderWidth: 3,
    borderColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 6,
  },
  thumbInnerCore: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#10B981',
  },

  /* Bottom Edge Labels Row */
  labelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 10,
    paddingHorizontal: 4,
  },
  labelText: {
    color: '#64748B',
    fontSize: 12,
    fontWeight: '500',
  },
  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
});
