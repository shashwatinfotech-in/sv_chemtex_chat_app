import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View, Animated, Platform, Pressable } from 'react-native';
import { colors, spacing, border, typography } from '../theme/colors';

export default function Header({ showBack, onBack, title = "SV Chemtex Assistant", subtitle = "Secure Lab Link • Online", avatar = "🧪" }) {
  const pulseAnim = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    // Pulse animation for the "online/secure" indicator dot
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0.4,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [pulseAnim]);

  return (
    <View style={styles.header}>
      <View style={styles.leftContainer}>
        {showBack && (
          <Pressable style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>←</Text>
          </Pressable>
        )}
        <View style={styles.botAvatar}>
          <Text style={styles.avatarText}>{avatar}</Text>
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.title}>{title}</Text>
          <View style={styles.statusRow}>
            <Animated.View style={[styles.statusDot, { opacity: pulseAnim }]} />
            <Text style={styles.statusText}>{subtitle}</Text>
          </View>
        </View>
      </View>
      <View style={styles.rightContainer}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>AI-V2</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: Platform.OS === 'ios' ? 70 : 64,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: Platform.OS === 'ios' ? 10 : 0,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 3,
      },
      android: {
        elevation: 4,
      },
      web: {
        boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.2)',
      }
    }),
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  botAvatar: {
    width: 40,
    height: 40,
    borderRadius: border.radiusRound,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.primary,
  },
  avatarText: {
    fontSize: 20,
  },
  infoContainer: {
    marginLeft: spacing.md,
  },
  title: {
    color: colors.textPrimary,
    fontSize: typography.sizeMd,
    fontWeight: typography.weightBold,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primaryLight,
    marginRight: 6,
  },
  statusText: {
    color: colors.textSecondary,
    fontSize: typography.sizeXs,
    fontWeight: typography.weightMedium,
  },
  rightContainer: {
    justifyContent: 'center',
  },
  badge: {
    backgroundColor: 'rgba(13, 148, 136, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(13, 148, 136, 0.3)',
    borderRadius: border.radiusSm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  badgeText: {
    color: colors.primaryLight,
    fontSize: typography.sizeXs,
    fontWeight: typography.weightBold,
  },
  backButton: {
    marginRight: spacing.sm,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  backButtonText: {
    color: colors.primaryLight,
    fontSize: typography.sizeLg,
    fontWeight: typography.weightBold,
  },
});
