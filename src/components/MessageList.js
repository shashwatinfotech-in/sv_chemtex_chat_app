import React, { useRef, useEffect } from 'react';
import { StyleSheet, FlatList, View, Text } from 'react-native';
import MessageItem from './MessageItem';
import TypingDots from './TypingDots';
import { colors, spacing, border, typography } from '../theme/colors';

export default function MessageList({
  messages = [],
  isTyping = false,
  selectedChemicalId,
  onSelectChemical,
  onConfirmBooking,
  onCancelBooking,
}) {
  const flatListRef = useRef(null);

  // Automatically scroll to end on message count change or typing changes
  useEffect(() => {
    if (flatListRef.current) {
      setTimeout(() => {
        flatListRef.current.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages.length, isTyping]);

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MessageItem
            message={item}
            selectedChemicalId={selectedChemicalId}
            onSelectChemical={onSelectChemical}
            onConfirmBooking={onConfirmBooking}
            onCancelBooking={onCancelBooking}
          />
        )}
        contentContainerStyle={styles.listContent}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />
      
      {/* Bot Typing Indicator */}
      {isTyping && (
        <View style={styles.typingContainer}>
          <View style={styles.botIcon}>
            <Text style={styles.botIconText}>🤖</Text>
          </View>
          <View style={styles.typingBubble}>
            <TypingDots />
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  listContent: {
    paddingVertical: spacing.md,
    paddingBottom: spacing.xxl,
  },
  typingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    marginVertical: spacing.xs,
    paddingBottom: spacing.md,
  },
  botIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
    borderColor: colors.border,
    borderWidth: 1,
  },
  botIconText: {
    fontSize: 16,
  },
  typingBubble: {
    backgroundColor: colors.botBubble,
    borderRadius: border.radiusMd,
    borderBottomLeftRadius: 4,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
  },
  loader: {
    marginRight: spacing.sm,
  },
  typingText: {
    color: colors.textSecondary,
    fontSize: typography.sizeSm,
    fontStyle: 'italic',
  },
});
