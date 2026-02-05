import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { AppButton, AppHeader, AppInput, AppScreen } from '@/components/ui';
import { Colors, Fonts, Spacing } from '@/constants/theme';

export default function SignInScreen() {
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
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to your account</Text>
        </View>
        <AppInput label="Email" placeholder="Enter your email" value="" />
        <AppInput label="Password" placeholder="Enter your password" value="" secureTextEntry />
        <Text style={styles.forgot} onPress={() => router.push('/(auth)/forgot')}>
          Forgot Password?
        </Text>
        <AppButton
          label="Sign In"
          onPress={() => router.push('/(tabs)/portfolio')}
          style={styles.primaryAction}
          textStyle={styles.primaryActionText}
        />
        <Text style={styles.linkText} onPress={() => router.push('/(auth)/phone')}>
          Create New Account
        </Text>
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
  forgot: {
    textAlign: 'right',
    color: Colors.copperDeep,
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
  },
  primaryAction: {
    backgroundColor: Colors.ink,
  },
  primaryActionText: {
    color: Colors.paper,
  },
  linkText: {
    textAlign: 'center',
    color: 'rgba(244,244,244,0.7)',
    fontSize: 12,
    fontFamily: Fonts.bodyLight,
  },
});
