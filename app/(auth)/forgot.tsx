import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { AppButton, AppCard, AppHeader, AppInput, AppScreen } from '@/components/ui';
import { Colors, Fonts, Spacing } from '@/constants/theme';

export default function ForgotPasswordScreen() {
  return (
    <AppScreen>
      <AppHeader title="Forgot Password" subtitle="Reset your account access" onBack={() => router.back()} />

      <AppCard style={styles.card}>
        <Text style={styles.cardTitle}>Reset Your Password</Text>
        <Text style={styles.cardSubtitle}>
          Enter your phone number and identification number to receive an OTP code.
        </Text>
        <View style={styles.form}>
          <AppInput label="Phone Number" placeholder="99001122" value="" />
          <AppInput label="Identification Number" placeholder="AA12345678" value="" />
          <View style={styles.captcha}>
            <Text style={styles.captchaText}>20 - 20 = ?</Text>
          </View>
          <AppInput label="Security Check" placeholder="Enter answer" value="" />
          <AppButton label="Send OTP Code" onPress={() => router.push('/(auth)/device')} />
        </View>
      </AppCard>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  card: {
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: Fonts.bodySemi,
  },
  cardSubtitle: {
    marginTop: Spacing.xs,
    color: Colors.muted,
    fontSize: 12,
  },
  form: {
    marginTop: Spacing.md,
    gap: Spacing.md,
  },
  captcha: {
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  captchaText: {
    fontSize: 16,
    letterSpacing: 1,
    color: Colors.muted,
    fontFamily: Fonts.bodySemi,
  },
});
