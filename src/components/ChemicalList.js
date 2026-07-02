import React from 'react';
import { StyleSheet, FlatList, View } from 'react-native';
import { chemicals } from '../data/chemicals';
import ChemicalCard from './ChemicalCard';
import { spacing } from '../theme/colors';

export default function ChemicalList({ onSelect, selectedChemicalId }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={chemicals}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <ChemicalCard
            chemical={item}
            onSelect={onSelect}
            isSelected={selectedChemicalId === item.id}
          />
        )}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.sm,
    width: '100%',
  },
  listContent: {
    paddingLeft: spacing.md,
    paddingRight: spacing.sm,
    paddingBottom: spacing.sm,
  },
});
