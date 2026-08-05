import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  chipContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 9999,
    backgroundColor: '#121518',
    borderWidth: 1,
    borderColor: '#252B32',
    minHeight: 44,
    gap: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  chipContainerActive: {
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    borderColor: '#10B981',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  chipContainerDisabled: {
    opacity: 0.4,
  },

  iconBadge: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  label: {
    color: '#94A3B8',
    fontSize: 14,
    fontWeight: '500',
  },
  labelActive: {
    color: '#10B981',
    fontWeight: '700',
  },

  checkmarkWrapper: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 2,
  },

  /* Group Layout */
  groupContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    width: '100%',
  },

  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
});
