import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, ScrollView, Pressable, Animated } from 'react-native';
import { colors, spacing, border, typography } from '../theme/colors';

export default function QuickReplies({ replies = [], onReplyPress }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(12)).current;

  useEffect(() => {
    if (replies && replies.length > 0) {
      fadeAnim.setValue(0);
      slideAnim.setValue(12);
      
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 250,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 250,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [replies]);

  if (!replies || replies.length === 0) return null;

  return (
    <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {replies.map((reply, index) => {
          // Style specific button indicators differently if desired
          const isCancel = reply === '❌ Cancel' || reply === 'Cancel';
          const isConfirm = reply === '✅ Confirm Booking';
          
          let pillStyle = styles.pill;
          let textStyle = styles.pillText;
          
          if (isCancel) {
            pillStyle = [styles.pill, styles.cancelPill];
            textStyle = [styles.pillText, styles.cancelPillText];
          } else if (isConfirm) {
            pillStyle = [styles.pill, styles.confirmPill];
            textStyle = [styles.pillText, styles.confirmPillText];
          }

          return (
            <Pressable
              key={`reply_${index}`}
              style={({ pressed }) => [
                pillStyle,
                pressed && styles.pillPressed,
              ]}
              onPress={() => onReplyPress(reply)}
            >
              <Text style={textStyle}>{reply}</Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: 'row',
  },
  pill: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: border.radiusRound,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
  },
  pillPressed: {
    backgroundColor: colors.primaryDark,
    borderColor: colors.primaryLight,
    opacity: 0.8,
  },
  pillText: {
    color: colors.primaryLight,
    fontSize: typography.sizeSm,
    fontWeight: typography.weightSemiBold,
  },
  cancelPill: {
    borderColor: 'rgba(239, 68, 68, 0.3)',
    backgroundColor: 'rgba(239, 68, 68, 0.05)',
  },
  cancelPillText: {
    color: colors.hazard.flammable,
  },
  confirmPill: {
    borderColor: 'rgba(20, 184, 166, 0.4)',
    backgroundColor: 'rgba(20, 184, 166, 0.1)',
  },
  confirmPillText: {
    color: colors.textPrimary,
  },
});
