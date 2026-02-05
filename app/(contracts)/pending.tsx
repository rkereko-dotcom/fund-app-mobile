import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';

import { AppButton, AppCard, AppHeader, AppPill, AppScreen } from '@/components/ui';
import { Colors, Fonts, Spacing } from '@/constants/theme';

export default function PendingContractsScreen() {
  return (
    <AppScreen>
      <AppHeader title="Pending Contracts" subtitle="Review and sign agreements" onBack={() => router.back()} />

      <View style={styles.list}>
        {[
          { title: 'Terms of Service', tag: 'v1.0-TOS' },
          { title: 'Privacy Policy', tag: 'v1.0-PP' },
          { title: 'Investment Agreement', tag: 'v1.0-IA' },
        ].map((item) => (
          <AppCard key={item.title}>
            <View style={styles.row}>
              <View>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.meta}>29 days left</Text>
              </View>
              <View style={styles.right}>
                <AppPill label="Pending" tone="warning" />
                <Text style={styles.version}>{item.tag}</Text>
              </View>
            </View>
            <AppButton label="Review & Sign" onPress={() => router.push('/(contracts)/sign')} />
          </AppCard>
        ))}
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: Spacing.lg,
    marginTop: Spacing.lg,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  title: {
    fontSize: 14,
    fontFamily: Fonts.bodySemi,
  },
  meta: {
    marginTop: 4,
    fontSize: 11,
    color: Colors.muted,
  },
  right: {
    alignItems: 'flex-end',
    gap: 6,
  },
  version: {
    fontSize: 10,
    color: Colors.muted,
  },
});
