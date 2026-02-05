import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { AppButton, AppHeader, AppScreen } from '@/components/ui';
import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';

export default function VerifyDeviceScreen() {
  return (
    <AppScreen>
      <AppHeader
        title="Verify Your Device"
        subtitle="A verification code has been sent to ****1082"
        onBack={() => router.back()}
      />

      <View style={styles.codeRow}>
        {Array.from({ length: 6 }).map((_, index) => (
          <View key={`code-${index}`} style={styles.codeBox}>
            {index === 0 ? <View style={styles.activeDot} /> : null}
          </View>
        ))}
      </View>

      <Text style={styles.timer}>Code expires in 4:59</Text>

      <View style={styles.actions}>
        <AppButton label="Verify" onPress={() => router.push('/(auth)/signin')} />
        <AppButton label="Resend Code" variant="secondary" />
        <AppButton label="Cancel" variant="ghost" onPress={() => router.back()} />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  codeRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    justifyContent: 'center',
    marginTop: Spacing.xl,
  },
  codeBox: {
    height: 48,
    width: 42,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: Colors.line,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeDot: {
    height: 16,
    width: 2,
    backgroundColor: Colors.copperDeep,
  },
  timer: {
    textAlign: 'center',
    marginTop: Spacing.md,
    color: Colors.muted,
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
  },
  actions: {
    marginTop: Spacing.lg,
    gap: Spacing.sm,
  },
});
