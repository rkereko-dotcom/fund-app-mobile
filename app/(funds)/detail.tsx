import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';

import { AppButton, AppCard, AppScreen } from '@/components/ui';
import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';
import { funds, setCurrentFund, useCurrentFund } from '@/lib/fund-store';

const FUND_META: Record<
  string,
  {
    objective: string;
    status: string;
    riskLevel: string;
    managementFee: string;
    performanceFee: string;
    totalAssets: string;
    inceptionDate: string;
  }
> = {
  'fund-1': {
    objective:
      'Fixed-income focused fund targeting stable returns with a diversified allocation across bonds and listed equities.',
    status: 'active',
    riskLevel: 'low',
    managementFee: '0.0175%',
    performanceFee: '0.1000%',
    totalAssets: 'MNT 300,000,000,000.00',
    inceptionDate: '2026.01.22',
  },
  'fund-2': {
    objective:
      'Balanced fund focused on Mongolian real estate development and operations.',
    status: 'active',
    riskLevel: 'medium',
    managementFee: '0.0200%',
    performanceFee: '0.1200%',
    totalAssets: 'MNT 120,000,000,000.00',
    inceptionDate: '2025.11.10',
  },
  'fund-3': {
    objective:
      'Diversified growth strategy across Mongolian equities and bonds.',
    status: 'active',
    riskLevel: 'high',
    managementFee: '0.0300%',
    performanceFee: '0.1500%',
    totalAssets: 'MNT 210,000,000,000.00',
    inceptionDate: '2025.07.05',
  },
};

export default function FundDetailScreen() {
  const { fundId } = useLocalSearchParams<{ fundId?: string }>();
  const currentFund = useCurrentFund();
  const selectedFund =
    funds.find((fund) => fund.id === fundId) ?? currentFund ?? funds[0];
  const meta = FUND_META[selectedFund.id] ?? FUND_META['fund-1'];
  const isCurrentFund = currentFund?.id === selectedFund.id;

  const detailRows = useMemo(
    () => [
      { label: 'Fund Code', value: selectedFund.shortCode },
      { label: 'Currency', value: 'MNT' },
      { label: 'Status', value: meta.status },
      { label: 'Risk Level', value: meta.riskLevel },
      { label: 'Management Fee', value: meta.managementFee },
      { label: 'Performance Fee', value: meta.performanceFee },
      { label: 'Total Net Assets', value: meta.totalAssets },
      { label: 'Inception Date', value: meta.inceptionDate },
    ],
    [meta, selectedFund.shortCode]
  );

  return (
    <AppScreen showGlow={false} style={styles.screen}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color={Colors.ink} />
        </Pressable>
        <Text style={styles.headerTitle}>Fund Details</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.badgeRow}>
          <View style={styles.fundCodePill}>
            <Text style={styles.fundCodeText}>{selectedFund.shortCode}</Text>
          </View>
          <View style={styles.typePill}>
            <Text style={styles.typePillText}>{selectedFund.type}</Text>
          </View>
        </View>
        <Text style={styles.fundTitle}>{selectedFund.title}</Text>

        <AppCard style={styles.card}>
          <View style={styles.statsRow}>
            <View style={styles.statBlock}>
              <Text style={styles.statLabel}>Current NAV</Text>
              <Text style={styles.statValue}>{selectedFund.nav}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statBlock}>
              <Text style={styles.statLabel}>Min. Investment</Text>
              <Text style={styles.statValue}>{selectedFund.minInvestment}</Text>
            </View>
          </View>
        </AppCard>

        <AppCard style={styles.card}>
          <Text style={styles.sectionTitle}>Investment Objective</Text>
          <Text style={styles.sectionText}>{meta.objective}</Text>
        </AppCard>

        <AppCard style={styles.card}>
          <Text style={styles.sectionTitle}>Fund Details</Text>
          <View style={styles.detailList}>
            {detailRows.map((row, index) => (
              <View
                key={row.label}
                style={[
                  styles.detailRow,
                  index < detailRows.length - 1 && styles.detailRowDivider,
                ]}
              >
                <Text style={styles.detailLabel}>{row.label}</Text>
                <Text style={styles.detailValue}>{row.value}</Text>
              </View>
            ))}
          </View>
        </AppCard>

        <AppButton
          label={isCurrentFund ? 'Joined' : 'Join Fund'}
          style={[styles.joinButton, isCurrentFund && styles.joinedButton]}
          textStyle={[styles.joinButtonText, isCurrentFund && styles.joinedButtonText]}
          onPress={
            isCurrentFund
              ? undefined
              : () => {
                  setCurrentFund(selectedFund);
                  router.back();
                }
          }
        />
      </ScrollView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#020202',
  },
  header: {
    marginTop: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    height: 36,
    width: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  headerSpacer: {
    width: 36,
  },
  content: {
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxl,
    gap: 3,
  },
  fundTitle: {
    fontSize: 28,
    lineHeight: 34,
    fontFamily: Fonts.displayBold,
    color: Colors.ink,
    marginBottom: 20,
  },
  typePill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    backgroundColor: '#D7FB43',
  },
  typePillText: {
    fontSize: 11,
    fontFamily: Fonts.bodySemi,
    color: '#0B0B0B',
    textTransform: 'lowercase',
  },
  badgeRow: {
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  fundCodePill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    backgroundColor: '#121212',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  fundCodeText: {
    fontSize: 11,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  card: {
    backgroundColor: '#0B0B0B',
    borderWidth: 0,
    padding: 20,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statBlock: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
  },
  statValue: {
    marginTop: 8,
    fontSize: 18,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  statDivider: {
    width: 1,
    height: 44,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  sectionText: {
    marginTop: 12,
    fontSize: 14,
    lineHeight: 20,
    color: 'rgba(255,255,255,0.7)',
  },
  detailList: {
    marginTop: 12,
  },
  detailRow: {
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailRowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.12)',
  },
  detailLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
  },
  detailValue: {
    fontSize: 13,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  joinButton: {
    marginTop: Spacing.md,
    backgroundColor: '#C7C7C7',
  },
  joinButtonText: {
    color: '#0B0B0B',
  },
  joinedButton: {
    backgroundColor: Colors.success,
  },
  joinedButtonText: {
    color: '#0B0B0B',
  },
});
