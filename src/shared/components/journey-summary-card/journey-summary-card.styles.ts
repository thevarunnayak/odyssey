import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#121518',
    borderWidth: 1,
    borderColor: '#252B32',
    borderRadius: 24,
    padding: 18,
    width: '100%',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },

  /* Header Row */
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8,
  },
  iconBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },

  /* Content Body */
  valueText: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 22,
  },

  /* Items Pills Grid */
  itemsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  itemPill: {
    backgroundColor: '#1E242B',
    borderWidth: 1,
    borderColor: '#252B32',
    borderRadius: 9999,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  itemPillText: {
    color: '#10B981',
    fontSize: 13,
    fontWeight: '600',
  },

  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
});
