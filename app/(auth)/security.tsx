import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { AppButton, AppHeader, AppInput, AppScreen } from '@/components/ui';
import { Colors, Fonts, Spacing } from '@/constants/theme';

export default function SecurityScreen() {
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
          <Text style={styles.title}>Security Information</Text>
          <Text style={styles.subtitle}>Set up your email and password.</Text>
        </View>
        <AppInput label="Email" placeholder="example@email.com" value="" />
        <AppInput label="Password" placeholder="Enter password" value="" secureTextEntry />
        <View style={styles.rules}>
          <Text style={styles.ruleTitle}>Password must contain:</Text>
          <Text style={styles.ruleItem}>- At least 8 characters</Text>
          <Text style={styles.ruleItem}>- One uppercase letter</Text>
          <Text style={styles.ruleItem}>- One number</Text>
          <Text style={styles.ruleItem}>- One special character</Text>
        </View>
        <AppInput label="Confirm Password" placeholder="Re-enter password" value="" secureTextEntry />
        <AppButton
          label="Complete Registration"
          onPress={() => router.push('/(auth)/complete')}
          style={styles.primaryAction}
          textStyle={styles.primaryActionText}
        />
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
  rules: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.line,
    padding: Spacing.md,
  },
  ruleTitle: {
    fontSize: 12,
    color: Colors.muted,
    marginBottom: Spacing.xs,
    fontFamily: Fonts.bodyMedium,
  },
  ruleItem: {
    fontSize: 12,
    color: Colors.muted,
    fontFamily: Fonts.body,
  },
  primaryAction: {
    backgroundColor: Colors.ink,
  },
  primaryActionText: {
    color: Colors.paper,
  },
});
