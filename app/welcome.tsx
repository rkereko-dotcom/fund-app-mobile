import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { AppButton, AppScreen, HeroMedia } from '@/components/ui';
import { Colors, Fonts, Spacing } from '@/constants/theme';

export default function WelcomeScreen() {
  return (
    <AppScreen glowCenterRatio={0.98}>
      <View style={styles.hero}>
        <Text style={styles.title}>Welcome to Assets</Text>
        <Text style={styles.subtitle}>
          Manage your digital assets securely and efficiently with a calm, guided onboarding.
        </Text>
        <HeroMedia height={300} />
      </View>

      <View style={[styles.content, styles.contentShift]}>
        <Text style={styles.infoText}>
          Create your account to get started with secure asset management. Complete registration
          with phone verification and citizen validation.
        </Text>

        <View style={styles.actions}>
          <AppButton
            label="Create Account"
            onPress={() => router.push('/(auth)/phone')}
            style={styles.primaryAction}
            textStyle={styles.primaryActionText}
          />
          <AppButton
            label="Sign In"
            variant="secondary"
            onPress={() => router.push('/(auth)/signin')}
            style={styles.secondaryAction}
          />
        </View>

        <Text style={styles.backLink} onPress={() => router.push('/')}>
          Back
        </Text>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    marginTop: 0,
    marginBottom: Spacing.md,
    width: '100%',
    position: 'relative',
  },
  content: {
    marginTop: -32,
  },
  contentShift: {
    marginTop: 12,
  },
  title: {
    fontSize: 32,
    fontFamily: Fonts.bodyLight,
    color: 'rgba(244,244,244,0.82)',
    textAlign: 'center',
    zIndex: 2,
  },
  subtitle: {
    marginTop: Spacing.sm,
    fontSize: 15,
    color: 'rgba(244,244,244,0.72)',
    fontFamily: Fonts.bodyLight,
    textAlign: 'center',
    zIndex: 2,
  },
  infoText: {
    fontSize: 13,
    color: Colors.muted,
    lineHeight: 20,
    marginTop: Spacing.lg,
    textAlign: 'center',
    fontFamily: Fonts.bodyLight,
  },
  actions: {
    marginTop: Spacing.lg,
    gap: Spacing.sm,
  },
  backLink: {
    marginTop: Spacing.md,
    textAlign: 'center',
    fontSize: 13,
    color: 'rgba(244,244,244,0.55)',
    fontFamily: Fonts.bodyLight,
  },
  primaryAction: {
    backgroundColor: Colors.ink,
  },
  primaryActionText: {
    color: Colors.paper,
  },
  secondaryAction: {
    borderColor: Colors.ink,
    borderWidth: 0.5,
  },
});
