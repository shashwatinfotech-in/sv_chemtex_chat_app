import React from 'react';
import { StyleSheet, Text, View, Pressable, Platform } from 'react-native';
import { getChemicalById } from '../data/chemicals';
import { colors, spacing, border, typography } from '../theme/colors';

export default function BookingSummaryCard({ chemicalId, quantity, totalPrice, onConfirm, onCancel }) {
  const chemical = getChemicalById(chemicalId);
  if (!chemical) return null;

  // Mock pricing parameters
  const transportSurcharge = 25.00; // Hazardous material freight charge
  const taxRate = 0.08; // 8% sales tax
  const subtotal = totalPrice;
  const tax = subtotal * taxRate;
  const grandTotal = subtotal + transportSurcharge + tax;

  // Delivery estimation (e.g. 3 days from now)
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 3);
  const dateString = deliveryDate.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <View style={styles.container}>
      {/* Receipt Header */}
      <View style={styles.header}>
        <Text style={styles.headerEmoji}>📋</Text>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Chemical Booking Draft</Text>
          <Text style={styles.headerSubtitle}>Compliance Review Required</Text>
        </View>
      </View>

      {/* Item summary */}
      <View style={styles.section}>
        <View style={styles.itemRow}>
          <View style={styles.itemDetails}>
            <Text style={styles.itemName}>{chemical.name}</Text>
            <Text style={styles.itemSpecs}>{chemical.formula} • {chemical.purity} • {chemical.grade}</Text>
          </View>
          <Text style={styles.itemQty}>{quantity} {chemical.unit}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      {/* Cost Breakdowns */}
      <View style={styles.section}>
        <View style={styles.costRow}>
          <Text style={styles.costLabel}>Subtotal</Text>
          <Text style={styles.costValue}>${subtotal.toFixed(2)}</Text>
        </View>
        <View style={styles.costRow}>
          <Text style={styles.costLabel}>Hazmat Transport Surcharge</Text>
          <Text style={styles.costValue}>${transportSurcharge.toFixed(2)}</Text>
        </View>
        <View style={styles.costRow}>
          <Text style={styles.costLabel}>Safety Regulatory Tax (8%)</Text>
          <Text style={styles.costValue}>${tax.toFixed(2)}</Text>
        </View>
        
        <View style={[styles.divider, { marginVertical: spacing.xs }]} />

        <View style={styles.costRow}>
          <Text style={styles.totalLabel}>Total Estimated Price</Text>
          <Text style={styles.totalValue}>${grandTotal.toFixed(2)}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      {/* Compliance / Shipping details */}
      <View style={styles.section}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Estimated Delivery:</Text>
          <Text style={styles.infoValue}>{dateString}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Licensing Code:</Text>
          <Text style={styles.infoValue}>FED-CHEM-LIC-PENDING</Text>
        </View>
        <View style={styles.safetyBox}>
          <Text style={styles.safetyText}>
            ⚠️ **Hazard Notice**: By confirming, you verify that your facility holds active clearances for storing and handling {chemical.hazards.join(' and ')} materials.
          </Text>
        </View>
      </View>

      {/* Confirmation Actions */}
      <View style={styles.buttonRow}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.cancelButton,
            pressed && styles.buttonPressed
          ]}
          onPress={onCancel}
        >
          <Text style={styles.cancelButtonText}>Cancel Draft</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.confirmButton,
            pressed && styles.buttonPressed
          ]}
          onPress={onConfirm}
        >
          <Text style={styles.confirmButtonText}>Confirm & Book</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: border.radiusMd,
    padding: spacing.md,
    width: '90%',
    alignSelf: 'center',
    marginVertical: spacing.sm,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
      },
      android: {
        elevation: 6,
      },
      web: {
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
      }
    }),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  headerEmoji: {
    fontSize: 24,
    marginRight: spacing.sm,
  },
  headerTitleContainer: {
    flex: 1,
  },
  headerTitle: {
    color: colors.textPrimary,
    fontSize: typography.sizeMd,
    fontWeight: typography.weightBold,
  },
  headerSubtitle: {
    color: colors.hazard.toxic,
    fontSize: 10,
    fontWeight: typography.weightBold,
    textTransform: 'uppercase',
  },
  section: {
    marginVertical: spacing.xs,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    color: colors.textPrimary,
    fontSize: typography.sizeMd,
    fontWeight: typography.weightSemiBold,
  },
  itemSpecs: {
    color: colors.textSecondary,
    fontSize: typography.sizeXs,
    marginTop: 2,
  },
  itemQty: {
    color: colors.primaryLight,
    fontSize: typography.sizeLg,
    fontWeight: typography.weightBold,
    paddingLeft: spacing.sm,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
  costRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 2,
  },
  costLabel: {
    color: colors.textSecondary,
    fontSize: typography.sizeSm,
  },
  costValue: {
    color: colors.textPrimary,
    fontSize: typography.sizeSm,
    fontWeight: typography.weightMedium,
  },
  totalLabel: {
    color: colors.textPrimary,
    fontSize: typography.sizeSm,
    fontWeight: typography.weightBold,
  },
  totalValue: {
    color: colors.primaryLight,
    fontSize: typography.sizeLg,
    fontWeight: typography.weightBold,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 2,
  },
  infoLabel: {
    color: colors.textSecondary,
    fontSize: typography.sizeSm,
  },
  infoValue: {
    color: colors.textPrimary,
    fontSize: typography.sizeSm,
    fontWeight: typography.weightMedium,
  },
  safetyBox: {
    backgroundColor: 'rgba(217, 119, 6, 0.08)',
    borderColor: 'rgba(217, 119, 6, 0.25)',
    borderWidth: 1,
    borderRadius: border.radiusSm,
    padding: spacing.sm,
    marginTop: spacing.md,
  },
  safetyText: {
    color: colors.hazard.toxic,
    fontSize: 11,
    lineHeight: 15,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.lg,
  },
  button: {
    flex: 1,
    paddingVertical: spacing.md,
    borderRadius: border.radiusSm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.4)',
    marginRight: spacing.sm,
  },
  cancelButtonText: {
    color: colors.hazard.flammable,
    fontSize: typography.sizeSm,
    fontWeight: typography.weightBold,
  },
  confirmButton: {
    backgroundColor: colors.primary,
  },
  confirmButtonText: {
    color: colors.white,
    fontSize: typography.sizeSm,
    fontWeight: typography.weightBold,
  },
  buttonPressed: {
    opacity: 0.7,
  },
});
