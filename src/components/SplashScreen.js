import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View, Animated, Platform } from 'react-native';
import { colors, spacing, border, typography } from '../theme/colors';

export default function SplashScreen({ onFinish }) {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const [statusText, setStatusText] = useState('Initializing SafeLink protocol...');
  const [progressPercent, setProgressPercent] = useState(0);

  useEffect(() => {
    // 1. Pulsing logo animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.15,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1.0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // 2. Progress bar animation (2.5 seconds)
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 2500,
      useNativeDriver: false, // width style doesn't support native driver
    }).start(() => {
      if (onFinish) {
        onFinish();
      }
    });

    // 3. Update status text and progress percent incrementally
    const progressListener = progressAnim.addListener(({ value }) => {
      const pct = Math.floor(value * 100);
      setProgressPercent(pct);

      if (pct < 25) {
        setStatusText('[SYS] Decrypting local database keys...');
      } else if (pct < 50) {
        setStatusText('[NET] Handshaking secure laboratory gateway...');
      } else if (pct < 75) {
        setStatusText('[ENV] Auditing compliance credentials...');
      } else if (pct < 95) {
        setStatusText('[SEC] Initializing federal clearance tunnels...');
      } else {
        setStatusText('[SEC] Portal ready. Secure link active.');
      }
    });

    return () => {
      progressAnim.removeListener(progressListener);
    };
  }, [onFinish, pulseAnim, progressAnim]);

  // Interpolate progress width
  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      {/* Background Glowing Aura */}
      <View style={styles.glowAura} pointerEvents="none" />

      {/* Pulsing Science Logo */}
      <Animated.View style={[styles.logoContainer, { transform: [{ scale: pulseAnim }] }]}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoText}>🔬</Text>
        </View>
      </Animated.View>

      {/* Brand Title */}
      <Text style={styles.brandTitle}>SV Chemtex Portal</Text>
      <Text style={styles.brandSubtitle}>Federal Laboratory Connection</Text>

      {/* Terminal Logs & Progress Footer */}
      <View style={styles.footer}>
        <View style={styles.terminalBox}>
          <Text style={styles.terminalText}>{statusText}</Text>
          <Text style={styles.progressText}>{progressPercent}%</Text>
        </View>

        {/* Progress Bar Track */}
        <View style={styles.progressBarTrack}>
          <Animated.View style={[styles.progressBarFill, { width: progressWidth }]} />
        </View>
        <Text style={styles.complianceNote}>SECURED LINK PROTOCOL AES-256</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  glowAura: {
    position: 'absolute',
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(20, 184, 166, 0.08)',
    ...Platform.select({
      web: {
        filter: 'blur(60px)',
      },
    }),
  },
  logoContainer: {
    marginBottom: spacing.lg,
  },
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.surfaceElevated,
    borderColor: colors.primary,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: colors.primaryLight,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 10,
      },
      android: {
        elevation: 10,
      },
      web: {
        boxShadow: '0 0 25px rgba(20, 184, 166, 0.40)',
      },
    }),
  },
  logoText: {
    fontSize: 50,
  },
  brandTitle: {
    color: colors.textPrimary,
    fontSize: typography.sizeXxl + 2,
    fontWeight: typography.weightBold,
    letterSpacing: 0.5,
  },
  brandSubtitle: {
    color: colors.textSecondary,
    fontSize: typography.sizeSm,
    marginTop: spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  footer: {
    position: 'absolute',
    bottom: 50,
    left: spacing.xl,
    right: spacing.xl,
    alignItems: 'center',
  },
  terminalBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: spacing.sm,
    paddingHorizontal: 4,
  },
  terminalText: {
    color: colors.primaryLight,
    fontFamily: Platform.OS === 'ios' ? 'Courier New' : 'monospace',
    fontSize: 10,
    flex: 1,
  },
  progressText: {
    color: colors.textPrimary,
    fontFamily: Platform.OS === 'ios' ? 'Courier New' : 'monospace',
    fontSize: 10,
    fontWeight: typography.weightBold,
    marginLeft: spacing.md,
  },
  progressBarTrack: {
    width: '100%',
    height: 4,
    backgroundColor: colors.surfaceElevated,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: colors.primaryLight,
    borderRadius: 2,
    ...Platform.select({
      web: {
        boxShadow: '0 0 10px rgba(20, 184, 166, 0.8)',
      },
    }),
  },
  complianceNote: {
    color: colors.textMuted,
    fontSize: 9,
    marginTop: spacing.sm,
    fontWeight: typography.weightMedium,
    letterSpacing: 0.5,
  },
});
