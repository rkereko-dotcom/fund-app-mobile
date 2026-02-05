import React from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';

type Tone = 'accent' | 'success' | 'warning' | 'muted';

type AppPillProps = {
  label: string;
  tone?: Tone;
  style?: StyleProp<ViewStyle>;
};

const toneStyles: Record<Tone, { backgroundColor: string; color: string }> = {
  accent: { backgroundColor: 'rgba(215,251,67,0.14)', color: Colors.copper },
  success: { backgroundColor: 'rgba(215,251,67,0.14)', color: Colors.success },
  warning: { backgroundColor: 'rgba(242,163,74,0.2)', color: Colors.warning },
  muted: { backgroundColor: Colors.surface, color: Colors.muted },
};

export function AppPill({ label, tone = 'accent', style }: AppPillProps) {
  const toneStyle = toneStyles[tone];
  return (
    <View style={[styles.base, { backgroundColor: toneStyle.backgroundColor }, style]}>
      <Text style={[styles.text, { color: toneStyle.color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    borderRadius: Radii.pill,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
  },
  text: {
    fontSize: 10,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    fontFamily: Fonts.bodySemi,
  },
});
