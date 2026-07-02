import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, TextInput, Pressable, Text, Keyboard, Animated } from 'react-native';
import { colors, spacing, border, typography } from '../theme/colors';

export default function InputBar({ onSend, placeholderText = 'Message ChemBot...' }) {
  const [text, setText] = useState('');
  const scaleAnim = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: text.trim() ? 1.0 : 0.85,
      friction: 5,
      tension: 100,
      useNativeDriver: true,
    }).start();
  }, [text, scaleAnim]);

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text);
    setText('');
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder={placeholderText}
          placeholderTextColor={colors.textMuted}
          value={text}
          onChangeText={setText}
          onSubmitEditing={handleSend}
          returnKeyType="send"
        />
        
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <Pressable
            style={({ pressed }) => [
              styles.sendButton,
              !text.trim() && styles.sendButtonDisabled,
              pressed && styles.sendButtonPressed,
            ]}
            onPress={handleSend}
            disabled={!text.trim()}
          >
            <Text style={styles.sendText}>➔</Text>
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceElevated,
    borderRadius: border.radiusRound,
    borderWidth: 1,
    borderColor: colors.border,
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
    height: 48,
  },
  input: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: typography.sizeMd,
    paddingVertical: spacing.sm,
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
  },
  sendButtonPressed: {
    opacity: 0.7,
  },
  sendText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
