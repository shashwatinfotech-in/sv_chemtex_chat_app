import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, Pressable, ActivityIndicator, KeyboardAvoidingView, Platform, Keyboard } from 'react-native';
import { colors, spacing, border, typography } from '../theme/colors';

export default function AuthScreen({ onLoginSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = () => {
    Keyboard.dismiss();
    setErrorMsg('');

    if (!username.trim() || !password.trim()) {
      setErrorMsg('Please enter both username and password.');
      return;
    }

    setIsLoading(true);

    // Simulate authentication API call
    setTimeout(() => {
      if (username.trim().toLowerCase() === 'ram' && password === '123') {
        setIsLoading(false);
        if (onLoginSuccess) {
          onLoginSuccess();
        }
      } else {
        setIsLoading(false);
        setErrorMsg('Invalid laboratory credentials. Access Denied.');
      }
    }, 1200);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Background Glowing Aura */}
      <View style={styles.glowAura} pointerEvents="none" />

      <View style={styles.loginCard}>
        {/* Terminal Header */}
        <View style={styles.cardHeader}>
          <Text style={styles.headerEmoji}>🔒</Text>
          <View>
            <Text style={styles.headerTitle}>Compliance Gateway</Text>
            <Text style={styles.headerSubtitle}>Verification Required</Text>
          </View>
        </View>

        {/* Info text */}
        <Text style={styles.infoText}>
          Establish a secure session to manage lab chemical bookings, settlements, and compliance manifests.
        </Text>

        {/* Error Message Alert */}
        {errorMsg.length > 0 && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorEmoji}>⚠️</Text>
            <Text style={styles.errorText}>{errorMsg}</Text>
          </View>
        )}

        {/* Username input */}
        <View style={styles.inputWrapper}>
          <Text style={styles.inputLabel}>Laboratory Username</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. pratham"
            placeholderTextColor={colors.textMuted}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        {/* Password input */}
        <View style={styles.inputWrapper}>
          <Text style={styles.inputLabel}>Access Password / PIN</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 123"
            placeholderTextColor={colors.textMuted}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            onSubmitEditing={handleLogin}
          />
        </View>

        {/* Submit button */}
        <Pressable
          style={({ pressed }) => [
            styles.loginBtn,
            pressed && styles.loginBtnPressed,
            isLoading && styles.loginBtnDisabled
          ]}
          onPress={handleLogin}
          disabled={isLoading}
        >
          {isLoading ? (
            <View style={styles.loadingRow}>
              <ActivityIndicator size="small" color={colors.white} style={styles.spinner} />
              <Text style={styles.loginBtnText}>Authenticating SafeLink...</Text>
            </View>
          ) : (
            <Text style={styles.loginBtnText}>Establish Connection</Text>
          )}
        </Pressable>

        {/* Credentials Reminder Helper */}
        <View style={styles.devReminderBox}>
          <Text style={styles.devReminderText}>
            💡 **Default User Account**:{'\n'}
            Username: <Text style={styles.boldText}>ram</Text>  |  Password: <Text style={styles.boldText}>123</Text>
          </Text>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    padding: spacing.lg,
  },
  glowAura: {
    position: 'absolute',
    top: '20%',
    left: '20%',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(79, 70, 229, 0.06)',
    ...Platform.select({
      web: {
        filter: 'blur(50px)',
      },
    }),
  },
  loginCard: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: border.radiusMd,
    padding: spacing.lg,
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 8,
      },
      web: {
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
      },
    }),
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  headerEmoji: {
    fontSize: 28,
    marginRight: spacing.md,
  },
  headerTitle: {
    color: colors.textPrimary,
    fontSize: typography.sizeMd + 1,
    fontWeight: typography.weightBold,
  },
  headerSubtitle: {
    color: colors.hazard.toxic,
    fontSize: 10,
    fontWeight: typography.weightBold,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 1,
  },
  infoText: {
    color: colors.textSecondary,
    fontSize: 12,
    lineHeight: 16,
    marginBottom: spacing.lg,
  },
  errorContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    borderColor: 'rgba(239, 68, 68, 0.25)',
    borderWidth: 1,
    borderRadius: border.radiusSm,
    padding: spacing.sm,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  errorEmoji: {
    marginRight: spacing.sm,
    fontSize: 14,
  },
  errorText: {
    color: colors.hazard.flammable,
    fontSize: 11,
    fontWeight: typography.weightMedium,
    flex: 1,
  },
  inputWrapper: {
    marginBottom: spacing.md,
  },
  inputLabel: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: typography.weightMedium,
    marginBottom: 6,
    paddingLeft: 2,
  },
  input: {
    backgroundColor: colors.surfaceElevated,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: border.radiusSm,
    height: 44,
    color: colors.textPrimary,
    paddingHorizontal: spacing.md,
    fontSize: typography.sizeSm,
  },
  loginBtn: {
    backgroundColor: colors.primary,
    borderRadius: border.radiusSm,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.md,
  },
  loginBtnPressed: {
    opacity: 0.8,
  },
  loginBtnDisabled: {
    backgroundColor: colors.surfaceElevated,
  },
  loginBtnText: {
    color: colors.white,
    fontSize: typography.sizeSm + 1,
    fontWeight: typography.weightBold,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spinner: {
    marginRight: spacing.sm,
  },
  devReminderBox: {
    backgroundColor: 'rgba(13, 148, 136, 0.05)',
    borderColor: 'rgba(13, 148, 136, 0.15)',
    borderWidth: 1,
    borderRadius: border.radiusSm,
    padding: spacing.sm,
    marginTop: spacing.lg,
  },
  devReminderText: {
    color: colors.primaryLight,
    fontSize: 10,
    lineHeight: 14,
    textAlign: 'center',
  },
  boldText: {
    fontWeight: typography.weightBold,
    color: colors.textPrimary,
  },
});
