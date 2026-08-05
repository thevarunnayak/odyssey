import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Root Screen
  screenContainer: {
    flex: 1,
    backgroundColor: '#0F1216',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 110, // Safe padding above bottom navigation dock
    gap: 20,
  },

  // Skeleton Styles
  skeletonHeroCard: {
    height: 100,
    backgroundColor: '#1E242B',
    borderRadius: 24,
  },
  skeletonSummaryCard: {
    height: 180,
    backgroundColor: '#1E242B',
    borderRadius: 24,
  },
  skeletonXpCard: {
    height: 70,
    backgroundColor: '#1E242B',
    borderRadius: 24,
  },
  skeletonQuestItem: {
    height: 84,
    backgroundColor: '#1E242B',
    borderRadius: 24,
  },

  // Empty State & Error State Cards
  emptyStateCard: {
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 24,
    padding: 28,
    alignItems: 'center',
    textAlign: 'center',
    marginVertical: 12,
  },
  emptyIconWrapper: {
    marginBottom: 16,
  },
  emptyStateTitle: {
    color: '#F8FAFC',
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 8,
  },
  emptyStateSubtitle: {
    color: '#94A3B8',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  generateButton: {
    backgroundColor: '#10B981',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  generateButtonText: {
    color: '#0F1216',
    fontSize: 15,
    fontWeight: '800',
  },

  // Error Card
  errorCard: {
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    borderWidth: 1.5,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
  },
  errorText: {
    color: '#FCA5A5',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 16,
  },

  // Section Header
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  sectionTitle: {
    color: '#F8FAFC',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  sectionSubtitle: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  sectionActionButton: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  sectionActionText: {
    color: '#10B981',
    fontSize: 13,
    fontWeight: '700',
  },

  // Hero Header Card (Unified Design Tokens)
  heroContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 24,
    padding: 20,

    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  heroLeft: {
    flex: 1,
  },
  heroGreeting: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '600',
  },
  heroName: {
    color: '#F8FAFC',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginTop: 2,
    marginBottom: 8,
  },
  heroBadgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  levelBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.4)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  levelBadgeText: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '700',
  },
  bondBadge: {
    backgroundColor: 'rgba(245, 158, 11, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.4)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  bondBadgeText: {
    color: '#F59E0B',
    fontSize: 11,
    fontWeight: '700',
  },
  spiritAvatarWrapper: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#1E242B',
    borderWidth: 2,
    borderColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },

  // Adventure Summary Featured Card
  summaryCard: {
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 24,
    padding: 20,
    position: 'relative',
    overflow: 'hidden',

    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  summaryTitle: {
    color: '#F8FAFC',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  summarySubtitle: {
    color: '#94A3B8',
    fontSize: 13,
    marginTop: 2,
  },
  progressPercentBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.14)',
    borderWidth: 1,
    borderColor: '#10B981',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  progressPercentText: {
    color: '#10B981',
    fontSize: 14,
    fontWeight: '800',
  },
  progressBarTrack: {
    height: 8,
    backgroundColor: '#1E242B',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 14,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 4,
  },
  summaryStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    rowGap: 4,
    marginBottom: 18,
  },
  summaryStatText: {
    color: '#CBD5E1',
    fontSize: 13,
    fontWeight: '600',
  },
  continueButton: {
    backgroundColor: '#10B981',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueButtonText: {
    color: '#0F1216',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: -0.2,
  },

  // XP Progress Card (Unified Design Tokens)
  xpCard: {
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 24,
    padding: 20,
  },
  xpHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  xpTitle: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '700',
  },
  xpAmountText: {
    color: '#F59E0B',
    fontSize: 13,
    fontWeight: '800',
  },

  // Premium Quest Card
  questCard: {
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 24,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,

    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  questCardActive: {
    borderColor: 'rgba(16, 185, 129, 0.45)',
    backgroundColor: '#141A1D',
  },
  questCardCompleted: {
    backgroundColor: 'rgba(16, 185, 129, 0.05)',
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  questIconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderColor: '#252B32',
    alignItems: 'center',
    justifyContent: 'center',
  },
  questContent: {
    flex: 1,
  },
  questHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  questTitle: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '700',
    flex: 1,
    marginRight: 8,
  },
  questTitleCompleted: {
    textDecorationLine: 'line-through',
    color: '#94A3B8',
  },
  difficultyBadge: {
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  difficultyText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#94A3B8',
  },
  questDescription: {
    color: '#94A3B8',
    fontSize: 12,
    lineHeight: 17,
    marginBottom: 8,
  },
  questFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    rowGap: 4,
    columnGap: 12,
  },
  questMetaText: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '600',
  },
  rewardsPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  xpRewardText: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '700',
  },
  coinRewardText: {
    color: '#F59E0B',
    fontSize: 11,
    fontWeight: '700',
  },

  // Premium Rewarding Completion Medallion Toggle Badge
  checkToggle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#475569',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  checkToggleActive: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.7,
    shadowRadius: 8,
    elevation: 6,
  },

  // Streak Card (Unified Design Tokens)
  streakCard: {
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: 'rgba(245, 158, 11, 0.35)',
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  streakIconWrapper: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(245, 158, 11, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  streakContent: {
    flex: 1,
  },
  streakTitle: {
    color: '#F8FAFC',
    fontSize: 17,
    fontWeight: '800',
  },
  streakSubtitle: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 2,
  },
  multiplierBadge: {
    backgroundColor: '#F59E0B',
    paddingVertical: 3,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginTop: 6,
    alignSelf: 'flex-start',
  },
  multiplierText: {
    color: '#0F1216',
    fontSize: 10,
    fontWeight: '800',
  },

  // Weekly Progress Card (Unified Design Tokens)
  weeklyCard: {
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 24,
    padding: 20,
  },
  weeklyDaysRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginTop: 14,
  },
  dayCol: {
    alignItems: 'center',
    gap: 8,
  },
  dayLabel: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '600',
  },
  dayLabelToday: {
    color: '#10B981',
    fontWeight: '800',
  },
  dayDot: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#1E242B',
    borderWidth: 1,
    borderColor: '#334155',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayDotCompleted: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },

  // Achievement Card (Unified Design Tokens)
  achievementCard: {
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: 'rgba(139, 92, 246, 0.35)',
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  achievementIconWrapper: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(139, 92, 246, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(139, 92, 246, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    color: '#F8FAFC',
    fontSize: 16,
    fontWeight: '700',
  },
  achievementBadgeText: {
    color: '#A78BFA',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },

  // Camp CTA Button on active cards
  campCTAButton: {
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    borderWidth: 1.5,
    borderColor: '#10B981',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  campCTAText: {
    color: '#10B981',
    fontSize: 13,
    fontWeight: '800',
  },

  // Completed badge on card
  questCompletedBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.4)',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 10,
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  questCompletedBadgeText: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '800',
  },

  // Completion Flow Sheet Container & Overlay
  completionOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(7, 9, 10, 0.85)',
    zIndex: 999,
    justifyContent: 'flex-end',
  },
  completionSheet: {
    backgroundColor: '#121518',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderWidth: 1.5,
    borderBottomWidth: 0,
    borderColor: '#252B32',
    padding: 24,
    paddingBottom: 44,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#334155',
    alignSelf: 'center',
    marginBottom: 20,
  },
  completionTitle: {
    color: '#F8FAFC',
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 6,
    letterSpacing: -0.5,
  },
  completionSubtitle: {
    color: '#94A3B8',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },

  // Hold progress button container
  holdWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 24,
    height: 120,
    position: 'relative',
  },
  holdProgressSvg: {
    position: 'absolute',
    transform: [{ rotate: '-90deg' }],
  },
  holdInnerButton: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  holdInnerButtonActive: {
    borderColor: '#10B981',
    shadowOpacity: 0.6,
  },
  holdText: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 4,
  },

  // Reflection options container & chips
  reflectionRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginTop: 8,
    marginBottom: 24,
  },
  reflectionChip: {
    flex: 1,
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reflectionChipSelected: {
    borderColor: '#10B981',
    backgroundColor: 'rgba(16, 185, 129, 0.08)',
  },
  reflectionEmoji: {
    fontSize: 22,
    marginBottom: 4,
  },
  reflectionText: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '700',
  },

  // Spirit guide encouragement balloon
  guideContainer: {
    alignItems: 'center',
    marginVertical: 16,
  },
  guideSpeechBubble: {
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    width: '100%',
  },
  guideQuote: {
    color: '#F8FAFC',
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    fontStyle: 'italic',
  },

  // Level Up overlay celebration
  levelUpOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(15, 18, 22, 0.95)',
    zIndex: 1000,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  levelUpTitle: {
    color: '#F59E0B',
    fontSize: 32,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: -1.0,
    marginVertical: 12,
  },
  levelUpText: {
    color: '#CBD5E1',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },

  // General layout helper
  rewardsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginVertical: 12,
  },
  rewardPillBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderWidth: 1,
    borderColor: '#252B32',
    borderRadius: 12,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },

  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },
});
