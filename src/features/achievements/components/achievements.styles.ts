import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 110, // Dock spacing
    gap: 24,
  },

  // 1. Vault Hero
  heroCard: {
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 24,
    padding: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  heroHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  heroTitleBlock: {
    flex: 1,
  },
  heroTitle: {
    color: '#F8FAFC',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: -0.8,
  },
  heroSubtitle: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 2,
    lineHeight: 18,
  },
  completionIndicator: {
    width: 54,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
  },
  percentText: {
    position: 'absolute',
    color: '#10B981',
    fontSize: 11,
    fontWeight: '800',
  },

  // 2. Featured Achievement
  featuredCard: {
    backgroundColor: '#14181E',
    borderWidth: 1.8,
    borderColor: 'rgba(245, 158, 11, 0.4)', // Gold overlay tint
    borderRadius: 26,
    padding: 20,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 15,
    elevation: 4,
  },
  featuredBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 16,
  },
  featuredBadgeFrame: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderWidth: 2,
    borderColor: '#F59E0B',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  featuredMetaBlock: {
    flex: 1,
  },
  rarityTag: {
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginBottom: 4,
  },
  rarityTagText: {
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  featuredTitle: {
    color: '#F8FAFC',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: -0.4,
  },
  featuredDate: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 2,
  },
  featuredDesc: {
    color: '#CBD5E1',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 14,
  },
  rewardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    borderTopWidth: 1,
    borderColor: '#252B32',
    paddingTop: 12,
  },
  rewardLabel: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '700',
  },
  rewardValue: {
    color: '#10B981',
    fontSize: 13,
    fontWeight: '800',
  },

  // 3. Collections Grid
  collectionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  collectionCard: {
    width: '48%',
    flexGrow: 1,
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 20,
    padding: 16,
  },
  collectionCardActive: {
    borderColor: '#10B981',
    backgroundColor: 'rgba(16, 185, 129, 0.03)',
  },
  collectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  collectionIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderWidth: 1,
    borderColor: '#252B32',
    alignItems: 'center',
    justifyContent: 'center',
  },
  collectionRatio: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '700',
  },
  collectionTitle: {
    color: '#F8FAFC',
    fontSize: 14,
    fontWeight: '800',
  },
  collectionPercent: {
    color: '#10B981',
    fontSize: 11,
    marginTop: 2,
  },

  // 4. Filter Pill Bar
  filterScrollView: {
    paddingVertical: 4,
    marginBottom: 8,
  },
  filterScrollContent: {
    gap: 10,
    paddingRight: 10,
  },
  filterChip: {
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 14,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  filterChipActive: {
    borderColor: '#10B981',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
  },
  filterChipText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '700',
  },
  filterChipTextActive: {
    color: '#10B981',
  },

  // 5. Achievements Grid Gallery
  galleryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  badgeCard: {
    width: '100%',
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  badgeCardUnlocked: {
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },
  badgeCardLocked: {
    opacity: 0.55,
  },
  badgeGlow: {
    position: 'absolute',
    width: 52,
    height: 52,
    borderRadius: 26,
    zIndex: -1,
  },
  badgeLeft: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 56,
  },
  badgeBadgeWrapper: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeCenter: {
    flex: 1,
    marginLeft: 14,
    marginRight: 10,
    justifyContent: 'center',
  },
  badgeTitle: {
    color: '#F8FAFC',
    fontSize: 14,
    fontWeight: '800',
  },
  badgeDesc: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 2,
    lineHeight: 15,
  },
  badgeRight: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    width: 75,
  },
  badgeStatusText: {
    fontSize: 11,
    fontWeight: '800',
  },
  badgeXP: {
    color: '#10B981',
    fontSize: 10,
    fontWeight: '700',
    marginTop: 3,
  },

  // Metallic Shine Sweep overlay
  shineOverlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    transform: [{ rotate: '25deg' }],
  },

  // Section Headers
  sectionHeader: {
    flexDirection: 'column',
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#F8FAFC',
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  sectionSubtitle: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },

  // Details sheet overlays
  sheetBackdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(11, 13, 14, 0.85)',
    zIndex: 100,
  },
  sheetContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#14181E',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderWidth: 1.5,
    borderColor: '#252B32',
    padding: 24,
    zIndex: 101,
  },
  sheetHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  sheetHandle: {
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#334155',
    marginBottom: 16,
    alignSelf: 'center',
  },
  sheetTitle: {
    color: '#F8FAFC',
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
  },
  sheetDescription: {
    color: '#CBD5E1',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: 8,
  },
  sheetMetaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginVertical: 18,
  },
  sheetMetaItem: {
    width: '47%',
    flexGrow: 1,
    backgroundColor: '#0F1216',
    borderWidth: 1,
    borderColor: '#252B32',
    borderRadius: 14,
    padding: 12,
  },
  sheetMetaLabel: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '700',
  },
  sheetMetaValue: {
    color: '#F8FAFC',
    fontSize: 13,
    fontWeight: '800',
    marginTop: 2,
  },
  sheetCloseButton: {
    backgroundColor: '#10B981',
    borderRadius: 16,
    paddingVertical: 15,
    width: '100%',
    alignItems: 'center',
    marginTop: 8,
  },
  sheetCloseText: {
    color: '#0F1216',
    fontSize: 15,
    fontWeight: '800',
  },

  // Font classes
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
});
