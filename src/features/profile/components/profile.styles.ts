import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Screen container
  screenContainer: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 120, gap: 24 },

  // Section headers
  sectionHeader: { flexDirection: 'column', marginBottom: 4 },
  sectionTitle: { color: '#F8FAFC', fontSize: 17, fontWeight: '800', letterSpacing: -0.3 },
  sectionSubtitle: { color: '#94A3B8', fontSize: 12, marginTop: 2 },

  // Hero Section
  heroContainer: {
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 20,
    gap: 12,
  },
  avatarRing: {
    width: 100,
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInner: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#14181E',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#252B32',
  },
  heroName: {
    color: '#F8FAFC',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  heroTitle: {
    color: '#10B981',
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  heroBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  heroBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.3)',
    borderRadius: 12,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  heroBadgeText: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '800',
  },
  heroGoldBadge: {
    backgroundColor: 'rgba(245, 158, 11, 0.12)',
    borderColor: 'rgba(245, 158, 11, 0.3)',
  },
  heroGoldBadgeText: {
    color: '#F59E0B',
  },

  // Player Card
  playerCard: {
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 24,
    padding: 20,
    overflow: 'hidden',
    position: 'relative',
  },
  playerCardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  playerCardLabel: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  playerCardValue: {
    color: '#F8FAFC',
    fontSize: 15,
    fontWeight: '800',
    marginTop: 2,
  },
  playerCardDivider: {
    height: 1,
    backgroundColor: '#252B32',
    marginVertical: 14,
  },
  playerCardStatRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  playerCardStatItem: {
    alignItems: 'center',
    flex: 1,
  },

  // Journey Progress
  progressCard: {
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 20,
    padding: 20,
  },
  progressBarTrack: {
    height: 8,
    backgroundColor: '#0B0D0E',
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 12,
    marginBottom: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 4,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressLabel: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '600',
  },
  progressValue: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '800',
  },

  // Statistics Grid
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  statCard: {
    width: '48%',
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 18,
    padding: 16,
    gap: 6,
  },
  statIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statIconBox: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    color: '#F8FAFC',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  statLabel: {
    color: '#94A3B8',
    fontSize: 11,
    fontWeight: '600',
  },

  // Strengths / Insights
  insightCard: {
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: 'rgba(16, 185, 129, 0.25)',
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  insightIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  insightText: {
    color: '#CBD5E1',
    fontSize: 13,
    fontWeight: '600',
    flex: 1,
    lineHeight: 18,
  },

  // Collections Grid
  collectionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  collectionCard: {
    width: '48%',
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
    gap: 8,
  },
  collectionLabel: {
    color: '#F8FAFC',
    fontSize: 13,
    fontWeight: '800',
    textAlign: 'center',
  },
  collectionPercent: {
    color: '#10B981',
    fontSize: 11,
    fontWeight: '700',
  },

  // Milestones Carousel
  milestoneScroll: {
    paddingRight: 20,
  },
  milestoneCard: {
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 16,
    padding: 14,
    width: 180,
    marginRight: 12,
    gap: 6,
  },
  milestoneType: {
    color: '#10B981',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  milestoneTitle: {
    color: '#F8FAFC',
    fontSize: 13,
    fontWeight: '800',
  },
  milestoneDate: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '600',
  },

  // Quick Actions
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  actionCard: {
    width: '48%',
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 18,
    padding: 18,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: {
    color: '#F8FAFC',
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },

  // Account Section
  accountCard: {
    backgroundColor: '#14181E',
    borderWidth: 1.5,
    borderColor: '#252B32',
    borderRadius: 20,
    padding: 20,
    gap: 16,
  },
  accountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  accountLabel: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '600',
  },
  accountValue: {
    color: '#F8FAFC',
    fontSize: 13,
    fontWeight: '700',
  },
  signOutButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderWidth: 1.5,
    borderColor: 'rgba(239, 68, 68, 0.3)',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  signOutText: {
    color: '#EF4444',
    fontSize: 14,
    fontWeight: '800',
  },

  // Metallic Shine (reused pattern)
  shineOverlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    transform: [{ rotate: '25deg' }],
  },

  // Font helpers
  fontJakarta: { fontFamily: 'PlusJakartaSans' },
  fontJakartaBold: { fontFamily: 'PlusJakartaSans_Bold' },
});
