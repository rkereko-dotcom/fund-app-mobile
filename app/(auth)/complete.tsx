import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { AppButton, AppCard, AppHeader, AppPill, AppScreen } from '@/components/ui';
import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';

export default function RegistrationCompleteScreen() {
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

      <View style={styles.headerText}>
        <Text style={styles.title}>Registration Complete</Text>
        <Text style={styles.subtitle}>Your account has been created.</Text>
      </View>

      <View style={styles.icon}>
        <Image source={require('@/Balance@1-3440x1305.png')} style={styles.iconImage} />
      </View>

      <AppCard style={styles.infoCard}>
        <Text style={styles.metaLabel}>Registration Number</Text>
        <Text style={styles.metaValue}>RD12345678</Text>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Name</Text>
          <Text style={styles.metaValue}>Batzaa Bayar-Erdene</Text>
        </View>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Phone</Text>
          <Text style={styles.metaValue}>99891082</Text>
        </View>
        <View style={styles.statusRow}>
          <AppPill label="KYC Pending" tone="warning" />
        </View>
      </AppCard>

      <View style={styles.actions}>
        <AppButton
          label="Start KYC"
        onPress={() => router.push('/status')}
          style={styles.primaryAction}
          textStyle={styles.primaryActionText}
        />
        <AppButton label="Go to Portfolio" variant="secondary" onPress={() => router.push('/(tabs)/portfolio')} />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#000000',
  },
  headerText: {
    marginBottom: Spacing.lg,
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
  infoCard: {
    marginBottom: Spacing.lg,
  },
  icon: {
    alignSelf: 'center',
    width: '100%',
    height: 250,
    borderRadius: Radii.pill,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  iconImage: {
    width: '130%',
    height: '130%',
    resizeMode: 'contain',
    marginLeft: 28,
  },
  metaLabel: {
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    color: Colors.muted,
  },
  metaValue: {
    fontSize: 14,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  metaRow: {
    marginTop: Spacing.sm,
  },
  statusRow: {
    marginTop: Spacing.md,
  },
  actions: {
    gap: Spacing.sm,
  },
  primaryAction: {
    backgroundColor: Colors.ink,
  },
  primaryActionText: {
    color: Colors.paper,
  },
});
