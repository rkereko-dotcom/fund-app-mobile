import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';

type SegmentedControlProps = {
  options: string[];
  activeIndex: number;
  onChange: (index: number) => void;
};

export function SegmentedControl({ options, activeIndex, onChange }: SegmentedControlProps) {
  return (
    <View style={styles.container}>
      {options.map((option, index) => {
        const isActive = index === activeIndex;
        return (
          <Pressable
            key={option}
            onPress={() => onChange(index)}
            style={[styles.item, isActive && styles.itemActive]}
          >
            <Text style={[styles.label, isActive && styles.labelActive]}>{option}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: Radii.md,
    borderWidth: 0,
    padding: 4,
  },
  item: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: Radii.md,
    alignItems: 'center',
  },
  itemActive: {
    backgroundColor: '#2A2A2A',
  },
  label: {
    fontSize: 12,
    fontFamily: Fonts.bodySemi,
    color: Colors.muted,
  },
  labelActive: {
    color: Colors.ink,
  },
});
