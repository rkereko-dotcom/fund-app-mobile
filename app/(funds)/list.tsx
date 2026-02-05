import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { AppCard, AppScreen } from '@/components/ui';
import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';
import { funds, useCurrentFund } from '@/lib/fund-store';

export default function FundListScreen() {
  const currentFund = useCurrentFund();
  const currentFundId = currentFund?.id ?? funds[0]?.id ?? null;
  const footerLayer = null;

  return (
    <AppScreen showGlow={false} style={styles.screen} stickyHeaderIndices={[0]}>
      <View style={styles.headerSticky}>
        <View style={styles.headerGradient} />
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color={Colors.ink} />
        </Pressable>
        <Text style={styles.headerTitle}>Select Fund</Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.list}>
        {[...funds]
          .sort((a, b) =>
            a.id === currentFundId ? -1 : b.id === currentFundId ? 1 : 0
          )
          .map((fund) => (
          <Pressable
            key={fund.id}
            onPress={() => router.push({ pathname: '/(funds)/detail', params: { fundId: fund.id } })}
            style={styles.cardPressable}
          >
            <AppCard
              style={[styles.fundCard, fund.id === currentFundId && styles.fundCardCurrent]}
            >
              <View style={styles.cardTopRow}>
                <View style={styles.shortCodePill}>
                  <Text style={styles.shortCodeText}>{fund.shortCode}</Text>
                </View>
                <View style={styles.badgeRow}>
                  {fund.id === currentFundId ? (
                    <View style={styles.currentBadge}>
                      <Ionicons name="checkmark-circle" size={18} color="#0B0B0B" />
                      <Text style={styles.currentBadgeText}>Current</Text>
                    </View>
                  ) : null}
                  <Pressable
                    style={styles.detailBadge}
                    onPress={(event) => {
                      event.stopPropagation();
                      router.push({ pathname: '/(funds)/detail', params: { fundId: fund.id } });
                    }}
                  >
                    <Ionicons name="chevron-forward" size={16} color="#FFFFFF" />
                  </Pressable>
                </View>
              </View>

              <Text style={styles.fundTitle}>{fund.title}</Text>

              <Text style={styles.fundSubtitle}>{fund.subtitle}</Text>

              <View style={styles.divider} />

              <View style={styles.statRow}>
                <Text style={styles.statLabel}>Current NAV:</Text>
                <Text style={styles.statValue}>{fund.nav}</Text>
              </View>
              <View style={styles.statRow}>
                <Text style={styles.statLabel}>Fund Type:</Text>
                <Text style={styles.statValue}>{fund.type}</Text>
              </View>
              <View style={styles.statRow}>
                <Text style={styles.statLabel}>Min. Investment:</Text>
                <Text style={styles.statValue}>{fund.minInvestment}</Text>
              </View>
            </AppCard>
          </Pressable>
        ))}
      </View>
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
  headerSticky: {
    marginTop: 0,
    marginHorizontal: -Spacing.lg,
    paddingTop: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'transparent',
    paddingBottom: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    zIndex: 10,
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
  list: {
    marginTop: Spacing.xl,
    gap: 3,
  },
  cardPressable: {
    borderRadius: Radii.lg,
  },
  fundCard: {
    backgroundColor: '#0B0B0B',
    borderWidth: 0,
    paddingVertical: 18,
    paddingHorizontal: 18,
    position: 'relative',
  },
  fundCardCurrent: {
    backgroundColor: '#121212',
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fundTitle: {
    fontSize: 20,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
    flex: 1,
    marginTop: 20,
  },
  currentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: '#D7FB43',
  },
  currentBadgeText: {
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
    color: '#0B0B0B',
  },
  detailBadge: {
    marginLeft: 10,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2F2F2F',
  },
  detailBadgeText: {
    fontSize: 12,
    fontFamily: Fonts.bodyMedium,
    color: 'rgba(255,255,255,0.7)',
  },
  shortCodePill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: Radii.pill,
    backgroundColor: '#1A1A1A',
  },
  shortCodeText: {
    fontSize: 11,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  fundSubtitle: {
    marginTop: 5,
    fontSize: 13,
    color: 'rgba(255,255,255,0.65)',
    lineHeight: 19,
  },
  divider: {
    marginTop: Spacing.md,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.12)',
    marginHorizontal: -18,
  },
  statRow: {
    marginTop: Spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
  },
  statValue: {
    fontSize: 13,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  headerGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(2,2,2,1)',
  },
});
