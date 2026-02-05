import React, { useState } from 'react';
import { Platform, StyleSheet, Text, TextInput, View } from 'react-native';

import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';

type AppInputProps = {
  label: string;
  placeholder?: string;
  value?: string;
  secureTextEntry?: boolean;
};

export function AppInput({ label, placeholder, value, secureTextEntry }: AppInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, isFocused && styles.inputFocused]}
        placeholder={placeholder}
        placeholderTextColor={Colors.muted}
        value={value}
        secureTextEntry={secureTextEntry}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.xs,
  },
  label: {
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: Colors.muted,
    fontFamily: Fonts.bodyMedium,
  },
  input: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    paddingHorizontal: Spacing.md,
    paddingVertical: 16,
    backgroundColor: Colors.surface,
    fontSize: 14,
    fontFamily: Fonts.body,
    color: Colors.ink,
    ...Platform.select({
      web: {
        outlineStyle: 'none',
        outlineWidth: 0,
        outlineColor: 'transparent',
      },
    }),
  },
  inputFocused: {
    borderColor: 'rgba(255,255,255,0.18)',
    backgroundColor: '#0E0E0E',
  },
});
