import React, { useState } from 'react';
import { StyleSheet, Text, View, Pressable, FlatList, ActivityIndicator, Platform } from 'react-native';
import { colors, spacing, border, typography } from '../theme/colors';
import { getChemicalById } from '../data/chemicals';

// Initial Mock Unpaid Invoices
const INITIAL_INVOICES = [
  {
    id: 'INV-8941A',
    orderId: 'CC-8941A-2026',
    chemicalId: 'chem_003', // Sulfuric Acid
    quantity: 2,
    totalPrice: 130.00,
    hazmatFee: 25.00,
    tax: 10.40,
    grandTotal: 165.40,
    dueDate: '2026-07-15',
    status: 'Unpaid',
  },
  {
    id: 'INV-5129D',
    orderId: 'CC-5129D-2026',
    chemicalId: 'chem_006', // Isopropanol
    quantity: 15,
    totalPrice: 480.00,
    hazmatFee: 25.00,
    tax: 38.40,
    grandTotal: 543.40,
    dueDate: '2026-07-10',
    status: 'Unpaid',
  },
];

export default function PaymentDueView({ onPaymentProcessed }) {
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);
  const [processingId, setProcessingId] = useState(null);

  // Filter out paid invoices to show pending, or keep them with "Paid" status.
  // Showing unpaid first, and paid at the bottom would be very clean.
  const unpaidInvoices = invoices.filter(inv => inv.status === 'Unpaid');
  const paidInvoices = invoices.filter(inv => inv.status === 'Paid');

  // Sum outstanding total
  const outstandingTotal = unpaidInvoices.reduce((acc, curr) => acc + curr.grandTotal, 0);

  const handlePay = (invoiceId) => {
    setProcessingId(invoiceId);
    
    // Simulate API call to payment gateway
    setTimeout(() => {
      setInvoices((prev) =>
        prev.map((inv) =>
          inv.id === invoiceId ? { ...inv, status: 'Paid' } : inv
        )
      );
      setProcessingId(null);
      if (onPaymentProcessed) {
        onPaymentProcessed();
      }
    }, 1200);
  };

  const renderInvoiceCard = ({ item: inv }) => {
    const chemical = getChemicalById(inv.chemicalId);
    if (!chemical) return null;

    const isUnpaid = inv.status === 'Unpaid';
    const isProcessing = processingId === inv.id;

    return (
      <View style={[styles.card, !isUnpaid && styles.cardPaid]}>
        {/* Header */}
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.invoiceId}>{inv.id}</Text>
            <Text style={styles.orderRef}>Ref: {inv.orderId}</Text>
          </View>
          <View style={styles.dateBlock}>
            <Text style={styles.dateLabel}>{isUnpaid ? 'Due Date' : 'Settled On'}</Text>
            <Text style={[styles.dateVal, !isUnpaid && styles.dateValPaid]}>
              📅 {isUnpaid ? inv.dueDate : 'Today'}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Product details */}
        <View style={styles.productRow}>
          <View>
            <Text style={styles.prodName}>{chemical.name}</Text>
            <Text style={styles.prodSpecs}>{chemical.formula} • {inv.quantity} {chemical.unit}</Text>
          </View>
          <Text style={styles.prodCost}>${inv.totalPrice.toFixed(2)}</Text>
        </View>

        {/* Hazmat & Tax breakdowns */}
        <View style={styles.breakdownBox}>
          <View style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>Hazmat Transport Surcharge</Text>
            <Text style={styles.breakdownVal}>${inv.hazmatFee.toFixed(2)}</Text>
          </View>
          <View style={styles.breakdownRow}>
            <Text style={styles.breakdownLabel}>Safety Regulatory Tax (8%)</Text>
            <Text style={styles.breakdownVal}>${inv.tax.toFixed(2)}</Text>
          </View>
          
          <View style={[styles.divider, { marginVertical: spacing.xs }]} />

          <View style={styles.breakdownRow}>
            <Text style={styles.totalLabel}>Grand Total</Text>
            <Text style={[styles.totalVal, !isUnpaid && styles.totalValPaid]}>
              ${inv.grandTotal.toFixed(2)}
            </Text>
          </View>
        </View>

        {/* Payment Action Button */}
        {isUnpaid ? (
          <Pressable
            style={({ pressed }) => [
              styles.payButton,
              pressed && styles.payButtonPressed,
              isProcessing && styles.payButtonDisabled
            ]}
            onPress={() => handlePay(inv.id)}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="small" color={colors.white} style={styles.loader} />
                <Text style={styles.payButtonText}>Settling SafeLink...</Text>
              </View>
            ) : (
              <Text style={styles.payButtonText}>💳 Pay Invoice Now</Text>
            )}
          </Pressable>
        ) : (
          <View style={styles.paidBadge}>
            <Text style={styles.paidBadgeText}>✓ Transaction Settled & Confirmed</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Outstanding Balance Banner */}
      <View style={styles.summaryBanner}>
        <View style={styles.glowAura} pointerEvents="none" />
        <Text style={styles.summaryLabel}>Total Outstanding Balance</Text>
        <Text style={styles.summaryAmount}>${outstandingTotal.toFixed(2)}</Text>
        <View style={styles.badgeRow}>
          <View style={styles.complianceBadge}>
            <Text style={styles.complianceBadgeText}>🛡️ SafeLink Secured</Text>
          </View>
          <View style={styles.invoiceCountBadge}>
            <Text style={styles.invoiceCountText}>{unpaidInvoices.length} Pending Invoices</Text>
          </View>
        </View>
      </View>

      {/* FlatList combining Unpaid and Paid */}
      <FlatList
        data={[...unpaidInvoices, ...paidInvoices]}
        keyExtractor={(item) => item.id}
        renderItem={renderInvoiceCard}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🎉</Text>
            <Text style={styles.emptyText}>All balances cleared! No pending payments.</Text>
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
  summaryBanner: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: border.radiusMd,
    padding: spacing.md,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  glowAura: {
    position: 'absolute',
    top: -50,
    left: -50,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(239, 68, 68, 0.08)',
    ...Platform.select({
      web: {
        filter: 'blur(30px)',
      },
    }),
  },
  summaryLabel: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: typography.weightMedium,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  summaryAmount: {
    color: colors.textPrimary,
    fontSize: typography.sizeXxl + 4,
    fontWeight: typography.weightBold,
    marginVertical: spacing.xs,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  complianceBadge: {
    backgroundColor: 'rgba(13, 148, 136, 0.1)',
    borderColor: 'rgba(13, 148, 136, 0.25)',
    borderWidth: 1,
    borderRadius: border.radiusSm,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginRight: spacing.sm,
  },
  complianceBadgeText: {
    color: colors.primaryLight,
    fontSize: 9,
    fontWeight: typography.weightBold,
  },
  invoiceCountBadge: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderColor: 'rgba(239, 68, 68, 0.25)',
    borderWidth: 1,
    borderRadius: border.radiusSm,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  invoiceCountText: {
    color: colors.hazard.flammable,
    fontSize: 9,
    fontWeight: typography.weightBold,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    paddingBottom: spacing.xxl,
  },
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: border.radiusMd,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  cardPaid: {
    opacity: 0.8,
    borderColor: 'rgba(13, 148, 136, 0.2)',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  invoiceId: {
    color: colors.textPrimary,
    fontSize: typography.sizeSm,
    fontWeight: typography.weightBold,
  },
  orderRef: {
    color: colors.textMuted,
    fontSize: 10,
    marginTop: 2,
  },
  dateBlock: {
    alignItems: 'flex-end',
  },
  dateLabel: {
    color: colors.textMuted,
    fontSize: 9,
    fontWeight: typography.weightMedium,
    textTransform: 'uppercase',
  },
  dateVal: {
    color: colors.hazard.toxic,
    fontSize: typography.sizeXs,
    fontWeight: typography.weightSemiBold,
    marginTop: 2,
  },
  dateValPaid: {
    color: colors.primaryLight,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
  productRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  prodName: {
    color: colors.textPrimary,
    fontSize: typography.sizeMd,
    fontWeight: typography.weightSemiBold,
  },
  prodSpecs: {
    color: colors.textSecondary,
    fontSize: typography.sizeXs,
    marginTop: 2,
  },
  prodCost: {
    color: colors.textPrimary,
    fontSize: typography.sizeMd,
    fontWeight: typography.weightBold,
  },
  breakdownBox: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: border.radiusSm,
    padding: spacing.sm,
    marginBottom: spacing.md,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 2,
  },
  breakdownLabel: {
    color: colors.textSecondary,
    fontSize: 10,
  },
  breakdownVal: {
    color: colors.textPrimary,
    fontSize: 10,
    fontWeight: typography.weightMedium,
  },
  totalLabel: {
    color: colors.textPrimary,
    fontSize: typography.sizeSm,
    fontWeight: typography.weightBold,
  },
  totalVal: {
    color: colors.hazard.flammable,
    fontSize: typography.sizeMd,
    fontWeight: typography.weightBold,
  },
  totalValPaid: {
    color: colors.primaryLight,
  },
  payButton: {
    backgroundColor: colors.primary,
    borderRadius: border.radiusSm,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  payButtonPressed: {
    opacity: 0.8,
  },
  payButtonDisabled: {
    backgroundColor: colors.surfaceElevated,
  },
  payButtonText: {
    color: colors.white,
    fontSize: typography.sizeSm,
    fontWeight: typography.weightBold,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loader: {
    marginRight: spacing.sm,
  },
  paidBadge: {
    borderColor: 'rgba(13, 148, 136, 0.4)',
    borderWidth: 1,
    borderRadius: border.radiusSm,
    backgroundColor: 'rgba(13, 148, 136, 0.08)',
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  paidBadgeText: {
    color: colors.primaryLight,
    fontSize: typography.sizeSm,
    fontWeight: typography.weightBold,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
  },
  emptyIcon: {
    fontSize: 40,
    color: colors.primaryLight,
    marginBottom: spacing.sm,
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: typography.sizeSm,
    textAlign: 'center',
  },
});
