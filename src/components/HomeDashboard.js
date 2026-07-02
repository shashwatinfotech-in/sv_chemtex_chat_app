import React from 'react';
import { StyleSheet, Text, View, Pressable, ScrollView, Platform } from 'react-native';
import { colors, spacing, border, typography } from '../theme/colors';

export default function HomeDashboard({ onNavigate, onLogout, stats = {} }) {
  const {
    pendingPaymentsCount = 2,
    unreadNotificationsCount = 3,
    totalOrdersCount = 5,
  } = stats;

  const cards = [
    {
      id: 'chat',
      title: 'Manage Order',
      subtitle: 'Order chemicals via AI ChemBot',
      icon: '💬',
      badge: 'Live',
      badgeColor: colors.primaryLight,
    },
    {
      id: 'history',
      title: 'Order History',
      subtitle: 'Track and filter past bookings',
      icon: '📦',
      badge: `${totalOrdersCount} Total`,
      badgeColor: colors.textSecondary,
    },
    {
      id: 'payments',
      title: 'Payment Due',
      subtitle: 'Pending invoices & settlements',
      icon: '💳',
      badge: pendingPaymentsCount > 0 ? `${pendingPaymentsCount} Due` : null,
      badgeColor: colors.hazard.flammable,
    },
    {
      id: 'notifications',
      title: 'Notifications',
      subtitle: 'Safety alerts & dispatch updates',
      icon: '🔔',
      badge: unreadNotificationsCount > 0 ? `${unreadNotificationsCount} New` : null,
      badgeColor: colors.secondary,
    },
  ];

  return (
    <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.contentContainer}>
      {/* Welcome Banner */}
      <View style={styles.welcomeBanner}>
        <View style={styles.avatarRow}>
          <View style={styles.userAvatar}>
            <Text style={styles.avatarText}>🔬</Text>
          </View>
          <View style={styles.userTextContainer}>
            <Text style={styles.greetingText}>Welcome Back,</Text>
            <Text style={styles.userNameText}>Dr. Sarah Jenkins</Text>
            <Text style={styles.userRoleText}>Lead Compliance Chemist</Text>
          </View>
          {onLogout && (
            <Pressable
              style={({ pressed }) => [
                styles.signOutButton,
                pressed && styles.signOutButtonPressed
              ]}
              onPress={onLogout}
            >
              <Text style={styles.signOutButtonText}>Sign Out</Text>
            </Pressable>
          )}
        </View>
      </View>

      {/* System Status Summary */}
      <View style={styles.statusSummaryCard}>
        <View style={styles.statusItem}>
          <Text style={styles.statusLabel}>Compliance Status</Text>
          <Text style={[styles.statusValue, { color: colors.primaryLight }]}>SECURE ✓</Text>
        </View>
        <View style={styles.statusDivider} />
        <View style={styles.statusItem}>
          <Text style={styles.statusLabel}>Active Lab Clearance</Text>
          <Text style={styles.statusValue}>Level-4</Text>
        </View>
        <View style={styles.statusDivider} />
        <View style={styles.statusItem}>
          <Text style={styles.statusLabel}>Pending Actions</Text>
          <Text style={[styles.statusValue, { color: colors.hazard.toxic }]}>
            {pendingPaymentsCount + unreadNotificationsCount} Tasks
          </Text>
        </View>
      </View>

      {/* Section Title */}
      <Text style={styles.sectionTitle}>Lab Dashboard Operations</Text>

      {/* Grid Layout of Operations */}
      <View style={styles.grid}>
        {cards.map((card) => (
          <Pressable
            key={card.id}
            style={({ pressed }) => [
              styles.card,
              pressed && styles.cardPressed
            ]}
            onPress={() => onNavigate(card.id)}
          >
            <View style={styles.cardHeader}>
              <View style={styles.iconCircle}>
                <Text style={styles.cardIcon}>{card.icon}</Text>
              </View>
              {card.badge && (
                <View style={[styles.badge, { backgroundColor: card.badgeColor + '20', borderColor: card.badgeColor + '50' }]}>
                  <Text style={[styles.badgeText, { color: card.badgeColor }]}>{card.badge}</Text>
                </View>
              )}
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.cardTitle}>{card.title}</Text>
              <Text style={styles.cardSubtitle}>{card.subtitle}</Text>
            </View>
            <View style={styles.cardFooter}>
              <Text style={styles.actionText}>Access Portal →</Text>
            </View>
          </Pressable>
        ))}
      </View>

      {/* Laboratory Notice */}
      <View style={styles.noticeBox}>
        <Text style={styles.noticeTitle}>🛡️ Safety Regulation Bulletin</Text>
        <Text style={styles.noticeText}>
          All order drafts must go through compliance screening. Before ordering flammable or corrosive chemicals, verify your chemical containment ventilation system.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  contentContainer: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  welcomeBanner: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: border.radiusMd,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...Platform.select({
      web: {
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.25)',
      },
    }),
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: colors.surfaceElevated,
    borderColor: colors.primary,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 26,
  },
  userTextContainer: {
    marginLeft: spacing.md,
    flex: 1,
  },
  greetingText: {
    color: colors.textSecondary,
    fontSize: typography.sizeSm,
  },
  userNameText: {
    color: colors.textPrimary,
    fontSize: typography.sizeLg,
    fontWeight: typography.weightBold,
    marginTop: 1,
  },
  userRoleText: {
    color: colors.textMuted,
    fontSize: 11,
    marginTop: 2,
    fontWeight: typography.weightMedium,
  },
  statusSummaryCard: {
    flexDirection: 'row',
    backgroundColor: colors.surfaceElevated,
    borderRadius: border.radiusMd,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderColor: 'rgba(255, 255, 255, 0.03)',
    borderWidth: 1,
    marginBottom: spacing.lg,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statusItem: {
    flex: 1,
    alignItems: 'center',
  },
  statusLabel: {
    color: colors.textMuted,
    fontSize: 9,
    fontWeight: typography.weightMedium,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  statusValue: {
    color: colors.textPrimary,
    fontSize: typography.sizeSm,
    fontWeight: typography.weightBold,
  },
  statusDivider: {
    width: 1,
    height: '60%',
    backgroundColor: colors.border,
  },
  sectionTitle: {
    color: colors.textPrimary,
    fontSize: typography.sizeLg,
    fontWeight: typography.weightBold,
    marginBottom: spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: border.radiusMd,
    padding: spacing.md,
    width: '48%',
    height: 160,
    marginBottom: spacing.md,
    justifyContent: 'space-between',
    ...Platform.select({
      web: {
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.15)',
        transition: 'transform 0.2s, background-color 0.2s',
      },
    }),
  },
  cardPressed: {
    backgroundColor: colors.surfaceElevated,
    borderColor: colors.primaryLight,
    transform: [{ scale: 0.98 }],
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
  },
  cardIcon: {
    fontSize: 18,
  },
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: border.radiusSm,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: typography.weightBold,
  },
  cardInfo: {
    marginTop: spacing.xs,
  },
  cardTitle: {
    color: colors.textPrimary,
    fontSize: typography.sizeMd,
    fontWeight: typography.weightBold,
  },
  cardSubtitle: {
    color: colors.textSecondary,
    fontSize: 10,
    marginTop: 2,
    lineHeight: 13,
  },
  cardFooter: {
    alignItems: 'flex-end',
  },
  actionText: {
    color: colors.primaryLight,
    fontSize: 11,
    fontWeight: typography.weightSemiBold,
  },
  noticeBox: {
    backgroundColor: 'rgba(13, 148, 136, 0.05)',
    borderColor: 'rgba(13, 148, 136, 0.15)',
    borderWidth: 1,
    borderRadius: border.radiusMd,
    padding: spacing.md,
    marginTop: spacing.sm,
  },
  noticeTitle: {
    color: colors.primaryLight,
    fontSize: typography.sizeSm,
    fontWeight: typography.weightBold,
    marginBottom: 4,
  },
  noticeText: {
    color: colors.textSecondary,
    fontSize: 11,
    lineHeight: 16,
  },
  signOutButton: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderColor: 'rgba(239, 68, 68, 0.25)',
    borderWidth: 1,
    borderRadius: border.radiusSm,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    marginLeft: spacing.sm,
  },
  signOutButtonPressed: {
    opacity: 0.7,
  },
  signOutButtonText: {
    color: colors.hazard.flammable,
    fontSize: 10,
    fontWeight: typography.weightBold,
  },
});
