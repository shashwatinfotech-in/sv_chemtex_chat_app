import React from 'react';
import { StyleSheet, Text, View, Platform } from 'react-native';
import { colors, spacing, border, typography } from '../theme/colors';
import ChemicalList from './ChemicalList';
import BookingSummaryCard from './BookingSummaryCard';

export default function MessageItem({
  message,
  onSelectChemical,
  selectedChemicalId,
  onConfirmBooking,
  onCancelBooking,
}) {
  const { sender, text, timestamp, customComponent, props } = message;
  const isUser = sender === 'user';

  // Format timestamp (e.g. "10:42 AM")
  const formatTime = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <View style={[styles.messageRow, isUser ? styles.rowUser : styles.rowBot]}>
      {/* Bot Icon */}
      {!isUser && (
        <View style={styles.botIcon}>
          <Text style={styles.botIconText}>🤖</Text>
        </View>
      )}

      {/* Bubble Container */}
      <View style={[styles.bubbleContainer, isUser ? { alignItems: 'flex-end' } : { alignItems: 'flex-start' }]}>
        {/* Main Text Bubble */}
        {text ? (
          <View style={[
            styles.bubble,
            isUser ? styles.bubbleUser : styles.bubbleBot,
            // If there's an associated custom component directly below, adjust bottom rounding
            customComponent ? styles.bubbleWithAttached : null
          ]}>
            <Text style={[styles.messageText, isUser ? styles.textUser : styles.textBot]}>
              {text}
            </Text>
            <Text style={[styles.timeText, isUser ? styles.timeUser : styles.timeBot]}>
              {formatTime(timestamp)}
            </Text>
          </View>
        ) : null}

        {/* Custom Interactive Components Inline */}
        {customComponent === 'chemical_list' && (
          <ChemicalList
            onSelect={onSelectChemical}
            selectedChemicalId={selectedChemicalId}
          />
        )}

        {customComponent === 'booking_summary' && props && (
          <BookingSummaryCard
            chemicalId={props.chemicalId}
            quantity={props.quantity}
            totalPrice={props.totalPrice}
            onConfirm={onConfirmBooking}
            onCancel={onCancelBooking}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  messageRow: {
    flexDirection: 'row',
    marginVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'flex-end',
  },
  rowUser: {
    justifyContent: 'flex-end',
  },
  rowBot: {
    justifyContent: 'flex-start',
  },
  botIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
    marginBottom: spacing.xs,
    borderColor: colors.border,
    borderWidth: 1,
  },
  botIconText: {
    fontSize: 16,
  },
  bubbleContainer: {
    flex: 1,
    maxWidth: '85%',
  },
  bubble: {
    borderRadius: border.radiusMd,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.15,
        shadowRadius: 1.5,
      },
      android: {
        elevation: 1.5,
      },
      web: {
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.15)',
      }
    }),
  },
  bubbleWithAttached: {
    borderBottomLeftRadius: 4,
    marginBottom: spacing.xs,
  },
  bubbleUser: {
    backgroundColor: colors.userBubble,
    borderBottomRightRadius: 4,
  },
  bubbleBot: {
    backgroundColor: colors.botBubble,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: typography.sizeMd,
    lineHeight: 20,
  },
  textUser: {
    color: colors.white,
  },
  textBot: {
    color: colors.textPrimary,
  },
  timeText: {
    fontSize: 10,
    marginTop: spacing.xs,
    alignSelf: 'flex-end',
  },
  timeUser: {
    color: 'rgba(255, 255, 255, 0.65)',
  },
  timeBot: {
    color: colors.textMuted,
  },
});
