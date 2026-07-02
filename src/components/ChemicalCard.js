import React, { useEffect, useRef } from 'react';
import { StyleSheet, Text, View, Pressable, Animated } from 'react-native';
import { colors, spacing, border, typography } from '../theme/colors';

// Simple helper to get hazard styling
const getHazardBadge = (hazardType) => {
  switch (hazardType) {
    case 'flammable':
      return {
        label: '🔥 Flammable',
        bg: 'rgba(239, 68, 68, 0.15)',
        border: 'rgba(239, 68, 68, 0.3)',
        color: colors.hazard.flammable,
      };
    case 'corrosive':
      return {
        label: '🧪 Corrosive',
        bg: 'rgba(139, 92, 246, 0.15)',
        border: 'rgba(139, 92, 246, 0.3)',
        color: colors.hazard.corrosive,
      };
    case 'toxic':
      return {
        label: '💀 Toxic',
        bg: 'rgba(217, 119, 6, 0.15)',
        border: 'rgba(217, 119, 6, 0.3)',
        color: colors.hazard.toxic,
      };
    case 'irritant':
      return {
        label: '⚠️ Irritant',
        bg: 'rgba(236, 72, 153, 0.15)',
        border: 'rgba(236, 72, 153, 0.3)',
        color: colors.hazard.irritant,
      };
    default:
      return {
        label: '⚠️ Warning',
        bg: 'rgba(107, 114, 128, 0.15)',
        border: 'rgba(107, 114, 128, 0.3)',
        color: colors.hazard.general,
      };
  }
};

export default function ChemicalCard({ chemical, onSelect, isSelected }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: isSelected ? 1.03 : 1.0,
      friction: 5,
      useNativeDriver: true,
    }).start();
  }, [isSelected, scaleAnim]);

  if (!chemical) return null;

  return (
    <Animated.View style={[
      styles.card, 
      isSelected && styles.cardSelected,
      { transform: [{ scale: scaleAnim }] }
    ]}>
      {/* Top Banner with Purity */}
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.name}>{chemical.name}</Text>
          <Text style={styles.formula}>{chemical.formula} • MW: {chemical.molecularWeight}</Text>
        </View>
        <View style={styles.purityBadge}>
          <Text style={styles.purityText}>{chemical.purity}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      {/* CAS, Grade & Info */}
      <View style={styles.detailsGrid}>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>CAS Number</Text>
          <Text style={styles.detailValue}>{chemical.cas}</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Grade Spec</Text>
          <Text style={styles.detailValue}>{chemical.grade}</Text>
        </View>
      </View>

      {/* Description */}
      <Text style={styles.description} numberOfLines={3}>
        {chemical.description}
      </Text>

      {/* Hazards Section */}
      <View style={styles.hazardContainer}>
        {chemical.hazards.map((h, i) => {
          const badge = getHazardBadge(h);
          return (
            <View 
              key={`haz_${i}`} 
              style={[
                styles.hazardBadge, 
                { backgroundColor: badge.bg, borderColor: badge.border }
              ]}
            >
              <Text style={[styles.hazardText, { color: badge.color }]}>{badge.label}</Text>
            </View>
          );
        })}
      </View>

      {/* Pricing & Selection Footer */}
      <View style={styles.cardFooter}>
        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>Price per Unit</Text>
          <Text style={styles.priceText}>
            ${chemical.pricePerUnit.toFixed(2)}
            <Text style={styles.unitText}> / {chemical.unit}</Text>
          </Text>
          <Text style={styles.stockText}>Avail: {chemical.stock}</Text>
        </View>
        
        <Pressable
          style={({ pressed }) => [
            styles.selectButton,
            isSelected && styles.selectButtonActive,
            pressed && styles.selectButtonPressed,
          ]}
          onPress={() => onSelect(chemical.id)}
        >
          <Text style={[styles.selectButtonText, isSelected && styles.selectButtonTextActive]}>
            {isSelected ? 'Selected ✓' : 'Select Chemical'}
          </Text>
        </Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: border.radiusMd,
    padding: spacing.md,
    width: 290,
    marginRight: spacing.md,
    justifyContent: 'space-between',
  },
  cardSelected: {
    borderColor: colors.primaryLight,
    backgroundColor: '#17223c',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  name: {
    color: colors.textPrimary,
    fontSize: typography.sizeMd,
    fontWeight: typography.weightBold,
  },
  formula: {
    color: colors.textSecondary,
    fontSize: typography.sizeXs,
    fontStyle: 'italic',
    marginTop: 2,
  },
  purityBadge: {
    backgroundColor: 'rgba(20, 184, 166, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(20, 184, 166, 0.3)',
    borderRadius: border.radiusSm,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  purityText: {
    color: colors.primaryLight,
    fontSize: typography.sizeXs,
    fontWeight: typography.weightBold,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
  detailsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  detailItem: {
    flex: 1,
  },
  detailLabel: {
    color: colors.textMuted,
    fontSize: 10,
    fontWeight: typography.weightMedium,
  },
  detailValue: {
    color: colors.textPrimary,
    fontSize: typography.sizeSm,
    fontWeight: typography.weightSemiBold,
    marginTop: 1,
  },
  description: {
    color: colors.textSecondary,
    fontSize: 12,
    lineHeight: 16,
    marginBottom: spacing.sm,
  },
  hazardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.md,
  },
  hazardBadge: {
    borderWidth: 1,
    borderRadius: border.radiusSm,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    marginRight: spacing.xs,
    marginBottom: spacing.xs,
  },
  hazardText: {
    fontSize: 10,
    fontWeight: typography.weightBold,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
  },
  priceContainer: {
    flex: 1.2,
  },
  priceLabel: {
    color: colors.textMuted,
    fontSize: 9,
    fontWeight: typography.weightMedium,
  },
  priceText: {
    color: colors.primaryLight,
    fontSize: typography.sizeLg,
    fontWeight: typography.weightBold,
  },
  unitText: {
    color: colors.textSecondary,
    fontSize: typography.sizeSm,
    fontWeight: typography.weightNormal,
  },
  stockText: {
    color: colors.textMuted,
    fontSize: 10,
    marginTop: 2,
  },
  selectButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: border.radiusSm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1.1,
  },
  selectButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  selectButtonPressed: {
    opacity: 0.7,
  },
  selectButtonText: {
    color: colors.primaryLight,
    fontSize: typography.sizeSm,
    fontWeight: typography.weightSemiBold,
  },
  selectButtonTextActive: {
    color: colors.white,
  },
});
