import React, { useState } from 'react';
import { StyleSheet, Text, View, Pressable, FlatList, TextInput, Platform } from 'react-native';
import { colors, spacing, border, typography } from '../theme/colors';
import { getChemicalById } from '../data/chemicals';

// Mock Order History data
const INITIAL_ORDERS = [
  {
    id: 'CC-8941A-2026',
    chemicalId: 'chem_003', // Sulfuric Acid
    quantity: 2,
    totalPrice: 130.00,
    hazmatFee: 25.00,
    tax: 10.40,
    grandTotal: 165.40,
    date: '2026-07-01',
    status: 'Processing',
  },
  {
    id: 'CC-2849C-2026',
    chemicalId: 'chem_002', // Sodium Hydroxide
    quantity: 50,
    totalPrice: 925.00,
    hazmatFee: 25.00,
    tax: 74.00,
    grandTotal: 1024.00,
    date: '2026-06-28',
    status: 'Delivered',
  },
  {
    id: 'CC-4820X-2026',
    chemicalId: 'chem_001', // Ethanol, Absolute
    quantity: 10,
    totalPrice: 450.00,
    hazmatFee: 25.00,
    tax: 36.00,
    grandTotal: 511.00,
    date: '2026-06-15',
    status: 'Delivered',
  },
  {
    id: 'CC-1093Z-2026',
    chemicalId: 'chem_004', // Acetone
    quantity: 5,
    totalPrice: 190.00,
    hazmatFee: 25.00,
    tax: 15.20,
    grandTotal: 230.20,
    date: '2026-05-02',
    status: 'Delivered',
  },
  {
    id: 'CC-7362B-2026',
    chemicalId: 'chem_005', // Hydrochloric Acid
    quantity: 15,
    totalPrice: 442.50,
    hazmatFee: 25.00,
    tax: 35.40,
    grandTotal: 502.90,
    date: '2026-04-18',
    status: 'Cancelled',
  },
];

export default function OrderHistoryView({ onBackToHome }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Delivered', 'Processing', 'Cancelled'];

  // Filter and Search logic
  const filteredOrders = INITIAL_ORDERS.filter((order) => {
    const chemical = getChemicalById(order.chemicalId);
    const chemName = chemical ? chemical.name.toLowerCase() : '';
    const formula = chemical ? chemical.formula.toLowerCase() : '';
    const orderId = order.id.toLowerCase();
    const query = searchQuery.toLowerCase();

    const matchesSearch =
      chemName.includes(query) ||
      formula.includes(query) ||
      orderId.includes(query);

    const matchesFilter = activeFilter === 'All' || order.status === activeFilter;

    return matchesSearch && matchesFilter;
  });

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Delivered':
        return {
          bg: 'rgba(13, 148, 136, 0.15)',
          color: colors.primaryLight,
          border: 'rgba(13, 148, 136, 0.3)',
        };
      case 'Processing':
        return {
          bg: 'rgba(59, 130, 246, 0.15)',
          color: colors.secondary,
          border: 'rgba(59, 130, 246, 0.3)',
        };
      case 'Cancelled':
        return {
          bg: 'rgba(239, 68, 68, 0.15)',
          color: colors.hazard.flammable,
          border: 'rgba(239, 68, 68, 0.3)',
        };
      default:
        return {
          bg: 'rgba(107, 114, 128, 0.15)',
          color: colors.textSecondary,
          border: 'rgba(107, 114, 128, 0.3)',
        };
    }
  };

  const renderOrderCard = ({ item: order }) => {
    const chemical = getChemicalById(order.chemicalId);
    if (!chemical) return null;

    const statusStyle = getStatusStyle(order.status);

    return (
      <View style={styles.card}>
        {/* Card Header */}
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.orderId}>{order.id}</Text>
            <Text style={styles.orderDate}>Ordered on {order.date}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: statusStyle.bg, borderColor: statusStyle.border }]}>
            <Text style={[styles.statusText, { color: statusStyle.color }]}>{order.status}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* Chemical Info */}
        <View style={styles.chemInfoRow}>
          <View>
            <Text style={styles.chemName}>{chemical.name}</Text>
            <Text style={styles.chemSpecs}>{chemical.formula} • Purity: {chemical.purity}</Text>
          </View>
          <Text style={styles.quantityText}>{order.quantity} {chemical.unit}</Text>
        </View>

        {/* Price Breakdown details */}
        <View style={styles.pricingRow}>
          <View style={styles.priceDetail}>
            <Text style={styles.priceDetailLabel}>Unit Price</Text>
            <Text style={styles.priceDetailVal}>${chemical.pricePerUnit.toFixed(2)}</Text>
          </View>
          <View style={styles.priceDetail}>
            <Text style={styles.priceDetailLabel}>Hazmat Fee</Text>
            <Text style={styles.priceDetailVal}>${order.hazmatFee.toFixed(2)}</Text>
          </View>
          <View style={styles.priceDetail}>
            <Text style={styles.priceDetailLabel}>Total</Text>
            <Text style={styles.grandTotalText}>${order.grandTotal.toFixed(2)}</Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Search Input */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search by Chemical Name, Formula, Order ID..."
          placeholderTextColor={colors.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <Pressable onPress={() => setSearchQuery('')}>
            <Text style={styles.clearIcon}>✕</Text>
          </Pressable>
        )}
      </View>

      {/* Filter Chip row */}
      <View style={styles.filterRow}>
        {filters.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <Pressable
              key={filter}
              style={[
                styles.filterChip,
                isActive && styles.filterChipActive
              ]}
              onPress={() => setActiveFilter(filter)}
            >
              <Text style={[styles.filterChipText, isActive && styles.filterChipTextActive]}>
                {filter}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Order List */}
      <FlatList
        data={filteredOrders}
        keyExtractor={(item) => item.id}
        renderItem={renderOrderCard}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📦</Text>
            <Text style={styles.emptyText}>No orders matched your search criteria.</Text>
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: border.radiusMd,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    paddingHorizontal: spacing.md,
    height: 46,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: typography.sizeSm,
    padding: 0,
  },
  clearIcon: {
    color: colors.textSecondary,
    fontSize: 16,
    marginLeft: spacing.sm,
  },
  filterRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    marginVertical: spacing.md,
  },
  filterChip: {
    backgroundColor: colors.surfaceElevated,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: border.radiusRound,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    marginRight: spacing.sm,
  },
  filterChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterChipText: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: typography.weightMedium,
  },
  filterChipTextActive: {
    color: colors.white,
    fontWeight: typography.weightBold,
  },
  listContent: {
    paddingHorizontal: spacing.lg,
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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  orderId: {
    color: colors.textPrimary,
    fontSize: typography.sizeSm,
    fontWeight: typography.weightBold,
  },
  orderDate: {
    color: colors.textMuted,
    fontSize: 10,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: border.radiusSm,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 9,
    fontWeight: typography.weightBold,
    textTransform: 'uppercase',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: spacing.sm,
  },
  chemInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  chemName: {
    color: colors.textPrimary,
    fontSize: typography.sizeMd,
    fontWeight: typography.weightSemiBold,
  },
  chemSpecs: {
    color: colors.textSecondary,
    fontSize: typography.sizeXs,
    marginTop: 2,
  },
  quantityText: {
    color: colors.primaryLight,
    fontSize: typography.sizeLg,
    fontWeight: typography.weightBold,
  },
  pricingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.surfaceElevated,
    borderRadius: border.radiusSm,
    padding: spacing.sm,
  },
  priceDetail: {
    alignItems: 'center',
    flex: 1,
  },
  priceDetailLabel: {
    color: colors.textMuted,
    fontSize: 9,
    fontWeight: typography.weightMedium,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  priceDetailVal: {
    color: colors.textSecondary,
    fontSize: typography.sizeSm,
    fontWeight: typography.weightMedium,
  },
  grandTotalText: {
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
    color: colors.textMuted,
    marginBottom: spacing.sm,
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: typography.sizeSm,
    textAlign: 'center',
  },
});
