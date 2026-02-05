import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { AppButton, AppCard, AppHeader, AppPill, AppScreen } from '@/components/ui';
import { Colors, Fonts, Spacing } from '@/constants/theme';

export default function KycStatusScreen() {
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
        <Text style={styles.title}>KYC Status</Text>
        <Text style={styles.subtitle}>Complete verification to invest</Text>
      </View>

      <AppCard>
        <View style={styles.statusRow}>
          <Text style={styles.statusLabel}>Overall Status</Text>
          <AppPill label="Pending" tone="warning" />
        </View>
        <Text style={styles.statusProgress}>35% Complete</Text>
        <View style={styles.progressTrack}>
          <View style={styles.progressFill} />
        </View>
      </AppCard>

      <Text style={styles.sectionTitle}>Required Documents</Text>
      <AppCard>
        {[
          { label: 'DAN Verification (e-Mongolia)', doc: 'dan' },
          { label: 'National ID (Front)', doc: 'id-front' },
          { label: 'National ID (Back)', doc: 'id-back' },
          { label: 'Selfie Photo', doc: 'selfie' },
        ].map((item, index) => (
          <View key={item.doc} style={[styles.listRow, index > 0 && styles.listRowBorder]}>
            <Text style={styles.listLabel}>{item.label}</Text>
            <Pressable
              style={styles.listActionPill}
              onPress={() => router.push({ pathname: '/upload', params: { doc: item.doc } })}
            >
              <Text style={styles.listActionText}>Upload</Text>
            </Pressable>
          </View>
        ))}
      </AppCard>

      <AppButton
        label="Continue Verification"
        onPress={() => router.push('/upload')}
        style={[styles.primaryAction, styles.primaryActionSpacing]}
        textStyle={styles.primaryActionText}
      />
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
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusLabel: {
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    color: Colors.muted,
  },
  statusProgress: {
    marginTop: Spacing.md,
    fontSize: 14,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  progressTrack: {
    height: 6,
    borderRadius: 6,
    backgroundColor: Colors.line,
    marginTop: Spacing.sm,
    overflow: 'hidden',
  },
  progressFill: {
    width: '35%',
    height: '100%',
    backgroundColor: Colors.copper,
  },
  sectionTitle: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
    fontSize: 16,
    fontFamily: Fonts.display,
    color: Colors.ink,
  },
  listRow: {
    paddingVertical: Spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  listRowBorder: {
    borderTopWidth: 1,
    borderTopColor: Colors.line,
  },
  listLabel: {
    fontSize: 13,
    color: Colors.ink,
  },
  listAction: {
    fontSize: 12,
    color: Colors.copperDeep,
    fontFamily: Fonts.bodySemi,
  },
  listActionPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#2F2F2F',
  },
  listActionText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
    fontFamily: Fonts.bodySemi,
  },
  primaryAction: {
    backgroundColor: Colors.ink,
  },
  primaryActionSpacing: {
    marginTop: Spacing.lg,
  },
  primaryActionText: {
    color: Colors.paper,
  },
});
