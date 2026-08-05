import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  containerDisabled: {
    opacity: 0.5,
  },

  /* Horizontal Segmented Bar */
  segmentedTrack: {
    flexDirection: 'row',
    backgroundColor: '#121518',
    borderWidth: 1,
    borderColor: '#252B32',
    borderRadius: 16,
    padding: 4,
    gap: 4,
    width: '100%',
    marginVertical: 12,
  },

  /* Segmented Tab Item */
  tabItem: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  tabItemActive: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderColor: '#10B981',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 4,
  },

  /* Icon Badge Container */
  iconContainer: {
    marginBottom: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Title Typography */
  tabTitle: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  tabTitleActive: {
    color: '#10B981',
    fontWeight: '700',
  },

  /* Active Description Banner below Segmented Control */
  descriptionCard: {
    backgroundColor: '#121518',
    borderWidth: 1,
    borderColor: '#252B32',
    borderRadius: 14,
    padding: 14,
    marginTop: 8,
  },
  descriptionText: {
    color: '#F8FAFC',
    fontSize: 13,
    lineHeight: 18,
    textAlign: 'center',
  },
  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
});
