import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { AppButton, AppHeader, AppInput, AppScreen } from '@/components/ui';
import { Colors, Fonts, Spacing } from '@/constants/theme';

export default function PersonalScreen() {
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
          <Text style={styles.title}>Personal Information</Text>
          <Text style={styles.subtitle}>Complete your profile details.</Text>
        </View>
        <AppInput label="Last Name (Cyrillic)" placeholder="Last name" value="" />
        <AppInput label="First Name (Cyrillic)" placeholder="First name" value="" />
        <AppInput label="Register Number" placeholder="RD12345678" value="" />
        <AppButton
          label="Continue"
          onPress={() => router.push('/(auth)/security')}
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
  primaryAction: {
    backgroundColor: Colors.ink,
  },
  primaryActionText: {
    color: Colors.paper,
  },
});
