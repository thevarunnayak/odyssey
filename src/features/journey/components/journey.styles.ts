import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 110, // Safe padding above bottom navigation dock
    gap: 24,
  },

  // 1. Journey Hero Styles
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
  chapterBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.4)',
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  chapterBadgeText: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '800',
  },
  xpLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
    marginBottom: 6,
  },
  xpLabelText: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '700',
  },
  percentBadgeText: {
    color: '#10B981',
    fontSize: 12,
    fontWeight: '800',
  },

  // Progress Bar
  progressBarTrack: {
    height: 8,
    backgroundColor: '#1E242B',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 4,
  },

  // 2. Journey Path (Vertical Adventure Map)
  pathContainer: {
    paddingVertical: 10,
    position: 'relative',
  },
  pathLine: {
    position: 'absolute',
    left: 27,
    top: 24,
    bottom: 24,
    width: 3,
    backgroundColor: '#1E242B',
    zIndex: 1,
  },
  pathLineCompleted: {
    backgroundColor: '#10B981',
  },
  nodeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 14,
    zIndex: 2,
  },
  nodeIndicatorWrapper: {
    width: 58,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeRing: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#334155',
    backgroundColor: '#0F1216',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeRingCompleted: {
    borderColor: '#10B981',
    backgroundColor: '#10B981',
  },
  nodeRingCurrent: {
    borderColor: '#10B981',
    backgroundColor: '#0F1216',
  },
  nodeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#334155',
  },
  nodeDotCompleted: {
    backgroundColor: '#0F1216',
  },
  nodeDotCurrent: {
    backgroundColor: '#10B981',
  },
  nodeContent: {
    flex: 1,
    marginLeft: 4,
    backgroundColor: '#14181E',
    borderWidth: 1,
    borderColor: '#252B32',
    borderRadius: 18,
    padding: 14,
  },
  nodeContentCurrent: {
    borderColor: 'rgba(16, 185, 129, 0.4)',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },
  nodeContentLocked: {
    opacity: 0.5,
  },
  nodeTitle: {
    color: '#F8FAFC',
    fontSize: 14,
    fontWeight: '800',
  },
  nodeSubtitle: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 2,
  },

  // 3. Current Chapter Objectives Card
  chapterCard: {
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 24,
    padding: 20,
  },
  objectiveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 6,
  },
  objectiveBox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#334155',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  objectiveBoxCompleted: {
    borderColor: '#10B981',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
  },
  objectiveText: {
    color: '#CBD5E1',
    fontSize: 13,
    flex: 1,
  },
  objectiveTextCompleted: {
    color: '#64748B',
    textDecorationLine: 'line-through',
  },

  // 4. Timeline Styles
  timelineCard: {
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 24,
    padding: 20,
  },
  timelineEvent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginVertical: 10,
  },
  timelineLeft: {
    width: 65,
    paddingRight: 10,
    alignItems: 'flex-end',
  },
  timelineDate: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '700',
  },
  timelineCenter: {
    width: 20,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    height: '100%',
  },
  timelineLine: {
    position: 'absolute',
    top: 14,
    bottom: -20,
    width: 2,
    backgroundColor: '#252B32',
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#334155',
    borderWidth: 2,
    borderColor: '#14181E',
    marginTop: 4,
  },
  timelineDotQuest: {
    backgroundColor: '#10B981',
  },
  timelineDotAchievement: {
    backgroundColor: '#8B5CF6',
  },
  timelineRight: {
    flex: 1,
    paddingLeft: 12,
  },
  timelineEventTitle: {
    color: '#F8FAFC',
    fontSize: 13,
    fontWeight: '700',
  },
  timelineEventDesc: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 1,
  },

  // 5. Statistics Styles
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    width: '48%', // Roughly split two columns
    flexGrow: 1,
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 20,
    padding: 16,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statIconBox: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderWidth: 1,
    borderColor: '#252B32',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    color: '#F8FAFC',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  statLabel: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 2,
  },

  // Section Header Layout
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

  // Font Classes
  fontJakarta: {
    fontFamily: 'PlusJakartaSans',
  },
  fontJakartaBold: {
    fontFamily: 'PlusJakartaSans_Bold',
  },

  // 6. Immersive animations styles
  orbitalRing: {
    position: 'absolute',
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: 'rgba(16, 185, 129, 0.4)',
    borderStyle: 'dashed',
    zIndex: 1,
  },
  floatingGuideContainer: {
    position: 'absolute',
    right: 16,
    top: 16,
    zIndex: 10,
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFill,
    opacity: 0.15,
  },
  continueButton: {
    backgroundColor: '#F59E0B',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  continueButtonText: {
    color: '#0F1216',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});
