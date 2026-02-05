import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { AppButton, AppCard, AppHeader, AppScreen } from '@/components/ui';
import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';

export default function ContractSignScreen() {
  return (
    <AppScreen>
      <AppHeader title="Contract Preview" subtitle="Investment Agreement" onBack={() => router.back()} />

      <AppCard>
        <View style={styles.preview} />
        <Text style={styles.previewNote}>Scroll to review the full contract text.</Text>
      </AppCard>

      <AppCard>
        <Text style={styles.signTitle}>Sign Below</Text>
        <View style={styles.signatureBox}>
          <Text style={styles.signatureHint}>Signature pad</Text>
        </View>
        <View style={styles.actions}>
          <AppButton label="Clear Signature" variant="secondary" />
          <AppButton label="Confirm Signature" onPress={() => router.push('/(tabs)/portfolio')} />
        </View>
      </AppCard>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  preview: {
    height: 160,
    borderRadius: Radii.md,
    backgroundColor: Colors.soft,
  },
  previewNote: {
    marginTop: Spacing.sm,
    fontSize: 11,
    color: Colors.muted,
  },
  signTitle: {
    fontSize: 14,
    fontFamily: Fonts.bodySemi,
    marginBottom: Spacing.sm,
  },
  signatureBox: {
    height: 140,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.line,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
  },
  signatureHint: {
    fontSize: 12,
    color: Colors.muted,
  },
  actions: {
    marginTop: Spacing.md,
    gap: Spacing.sm,
  },
});
