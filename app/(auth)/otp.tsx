import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { AppButton, AppHeader, AppInput, AppScreen } from '@/components/ui';
import { Colors, Fonts, Spacing } from '@/constants/theme';

export default function OtpScreen() {
  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/welcome');
    }
  };

  return (
    <AppScreen style={styles.screen} showGlow={false} headerSpacerHeight={0}>
      <AppHeader title="" onBack={handleBack} />

      <View style={styles.form}>
        <View style={styles.headerText}>
          <Text style={styles.title}>Verify OTP</Text>
          <Text style={styles.subtitle}>Code sent to ****1082</Text>
        </View>
        <AppInput label="OTP Code" placeholder="Enter 6-digit code" value="" />
        <AppButton
          label="Verify"
          onPress={() => router.push('/(auth)/personal')}
          style={styles.primaryAction}
          textStyle={styles.primaryActionText}
        />
        <Text style={styles.resend}>Resend code in 59s</Text>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#000000',
  },
  form: {
    marginTop: Spacing.lg,
    gap: Spacing.lg,
  },
  headerText: {
    marginBottom: Spacing.sm,
  },
  title: {
    fontSize: 24,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 12,
    color: Colors.muted,
    fontFamily: Fonts.body,
  },
  resend: {
    textAlign: 'center',
    color: Colors.muted,
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
  },
  primaryAction: {
    backgroundColor: Colors.ink,
  },
  primaryActionText: {
    color: Colors.paper,
  },
});
