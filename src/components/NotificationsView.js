import React, { useState } from 'react';
import { StyleSheet, Text, View, Pressable, FlatList, Platform } from 'react-native';
import { colors, spacing, border, typography } from '../theme/colors';

const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif_1',
    type: 'critical',
    title: 'Clearance Check Required',
    message: 'Please re-verify Level-4 lab credentials for your sulfuric acid booking (Ref: CC-8941A).',
    time: '2 hours ago',
    read: false,
  },
  {
    id: 'notif_2',
    type: 'warning',
    title: 'Safety Protocol Update',
    message: 'New ventilation requirements issued for storing Flammable absolute ethanol.',
    time: '1 day ago',
    read: false,
  },
  {
    id: 'notif_3',
    type: 'success',
    title: 'Order Dispatched',
    message: 'Order CC-2849C (Sodium Hydroxide) has been cleared by hazmat inspectors and is in transit.',
    time: '2 days ago',
    read: false,
  },
  {
    id: 'notif_4',
    type: 'info',
    title: 'Weekly Inventory Audit',
    message: 'Standard stock count completed. Ethanol stock replenished to 450 L.',
    time: '3 days ago',
    read: true,
  },
];

export default function NotificationsView({ onNotificationsChanged }) {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const handleMarkAllRead = () => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    setNotifications(updated);
    if (onNotificationsChanged) {
      const unreadCount = updated.filter(n => !n.read).length;
      onNotificationsChanged(unreadCount);
    }
  };

  const handleDismiss = (id) => {
    const updated = notifications.filter((n) => n.id !== id);
    setNotifications(updated);
    if (onNotificationsChanged) {
      const unreadCount = updated.filter(n => !n.read).length;
      onNotificationsChanged(unreadCount);
    }
  };

  const handleToggleRead = (id) => {
    const updated = notifications.map((n) =>
      n.id === id ? { ...n, read: !n.read } : n
    );
    setNotifications(updated);
    if (onNotificationsChanged) {
      const unreadCount = updated.filter(n => !n.read).length;
      onNotificationsChanged(unreadCount);
    }
  };

  const getAlertStyle = (type) => {
    switch (type) {
      case 'critical':
        return {
          color: colors.hazard.flammable,
          bg: 'rgba(239, 68, 68, 0.08)',
          border: 'rgba(239, 68, 68, 0.25)',
          badge: '🔴 Critical',
        };
      case 'warning':
        return {
          color: colors.hazard.toxic,
          bg: 'rgba(217, 119, 6, 0.08)',
          border: 'rgba(217, 119, 6, 0.25)',
          badge: '⚠️ Compliance',
        };
      case 'success':
        return {
          color: colors.primaryLight,
          bg: 'rgba(13, 148, 136, 0.08)',
          border: 'rgba(13, 148, 136, 0.25)',
          badge: '🟢 Dispatch',
        };
      case 'info':
      default:
        return {
          color: colors.secondary,
          bg: 'rgba(59, 130, 246, 0.08)',
          border: 'rgba(59, 130, 246, 0.25)',
          badge: '🔵 Update',
        };
    }
  };

  const renderNotifCard = ({ item: n }) => {
    const style = getAlertStyle(n.type);

    return (
      <View style={[
        styles.card, 
        { backgroundColor: style.bg, borderColor: style.border },
        n.read && styles.cardRead
      ]}>
        {/* Left Glow Accent Bar */}
        <View style={[styles.accentBar, { backgroundColor: style.color }]} />

        {/* Card Content */}
        <View style={styles.cardContent}>
          <View style={styles.cardHeader}>
            <View style={styles.badgeRow}>
              <Text style={[styles.badgeText, { color: style.color }]}>{style.badge}</Text>
              {!n.read && <View style={[styles.unreadDot, { backgroundColor: style.color }]} />}
            </View>
            <Text style={styles.timeText}>{n.time}</Text>
          </View>

          <Text style={[styles.titleText, n.read && styles.textReadMuted]}>{n.title}</Text>
          <Text style={[styles.messageText, n.read && styles.textReadMuted]}>{n.message}</Text>

          {/* Interactive footer actions */}
          <View style={styles.actionRow}>
            <Pressable 
              style={styles.actionBtn}
              onPress={() => handleToggleRead(n.id)}
            >
              <Text style={styles.actionBtnText}>
                {n.read ? 'Mark Unread' : 'Mark Read'}
              </Text>
            </Pressable>
            <Pressable 
              style={styles.actionBtn}
              onPress={() => handleDismiss(n.id)}
            >
              <Text style={[styles.actionBtnText, { color: colors.hazard.flammable }]}>
                Dismiss
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    );
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <View style={styles.container}>
      {/* Notifications Control Bar */}
      <View style={styles.controlHeader}>
        <Text style={styles.unreadCountText}>
          {unreadCount > 0 ? `${unreadCount} Unread Alerts` : 'System Fully Compliant'}
        </Text>
        {unreadCount > 0 && (
          <Pressable 
            style={({ pressed }) => [styles.markAllBtn, pressed && styles.btnPressed]}
            onPress={handleMarkAllRead}
          >
            <Text style={styles.markAllBtnText}>✓ Mark All Read</Text>
          </Pressable>
        )}
      </View>

      {/* Notifications List */}
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={renderNotifCard}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🔔</Text>
            <Text style={styles.emptyText}>All notifications cleared.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  controlHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  unreadCountText: {
    color: colors.textPrimary,
    fontSize: typography.sizeSm,
    fontWeight: typography.weightSemiBold,
  },
  markAllBtn: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: border.radiusSm,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
  },
  markAllBtnText: {
    color: colors.primaryLight,
    fontSize: 10,
    fontWeight: typography.weightBold,
  },
  btnPressed: {
    opacity: 0.7,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    paddingBottom: spacing.xxl,
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderRadius: border.radiusMd,
    marginBottom: spacing.md,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  cardRead: {
    opacity: 0.6,
    borderColor: colors.border,
    backgroundColor: 'rgba(21, 30, 51, 0.4)',
  },
  accentBar: {
    width: 4,
    height: '100%',
  },
  cardContent: {
    flex: 1,
    padding: spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 9,
    fontWeight: typography.weightBold,
    textTransform: 'uppercase',
  },
  unreadDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginLeft: 6,
  },
  timeText: {
    color: colors.textMuted,
    fontSize: 9,
  },
  titleText: {
    color: colors.textPrimary,
    fontSize: typography.sizeSm + 1,
    fontWeight: typography.weightBold,
    marginBottom: 4,
  },
  messageText: {
    color: colors.textSecondary,
    fontSize: 12,
    lineHeight: 16,
    marginBottom: spacing.md,
  },
  textReadMuted: {
    color: colors.textMuted,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.03)',
    paddingTop: spacing.sm,
  },
  actionBtn: {
    marginLeft: spacing.lg,
  },
  actionBtnText: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: typography.weightSemiBold,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
  },
  emptyIcon: {
    fontSize: 40,
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: typography.sizeSm,
    textAlign: 'center',
  },
});
