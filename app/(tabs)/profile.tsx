import React, { useState } from 'react';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { AppButton, AppCard, AppScreen } from '@/components/ui';
import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';
import { useCurrentFund } from '@/lib/fund-store';

export default function ProfileScreen() {
  const [showPersonalInfo, setShowPersonalInfo] = useState(true);
  const pendingContracts = 0;
  const isPendingZero = pendingContracts === 0;
  const currentFund = useCurrentFund();

  return (
    <AppScreen showGlow={false} style={styles.screen}>
      <Text style={styles.pageTitle}>Profile</Text>
      <View style={styles.summaryRow}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>MNT 120.0M</Text>
          <Text style={styles.summaryLabel}>Balance</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValue}>3</Text>
          <Text style={styles.summaryLabel}>Accounts</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryValueHighlight}>Approved</Text>
          <Text style={styles.summaryLabel}>KYC</Text>
        </View>
      </View>

      <View style={styles.stack}>
        <AppCard style={[styles.card, styles.profileCard]}>
          <View style={styles.profileRow}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>Р</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>Рэнчинбат</Text>
              <Text style={styles.profileName}>Пүрэвдорж</Text>
              <Text style={styles.profileEmail}>rk.ereko@gmail.com</Text>
            </View>
          </View>
        </AppCard>

        <AppCard style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.sectionTitle}>Account Status</Text>
          </View>
          <View style={[styles.infoRow, styles.infoRowStatus]}>
            <Text style={styles.infoLabel}>Status</Text>
            <View style={styles.badgeWarning}>
              <Text style={styles.badgeWarningText}>Pending</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>KYC</Text>
            <View style={styles.badgeSmall}>
              <Text style={styles.badgeTextSmall}>Approved</Text>
            </View>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Can Trade</Text>
            <View style={styles.badgeSmall}>
              <Text style={styles.badgeTextSmall}>Yes</Text>
            </View>
          </View>
        </AppCard>

        <AppCard style={[styles.card, styles.currentFundCard]}>
          <Text style={[styles.sectionTitle, styles.currentFundTitle]}>
            Current Fund
          </Text>
          <View style={styles.fundRow}>
            <View style={styles.fundMiniCard}>
              <View style={styles.fundMiniHeader}>
                <View style={styles.fundTag}>
                  <Text style={styles.fundTagText}>{currentFund.shortCode}</Text>
                </View>
                <View style={styles.fundTagStatus}>
                  <Text style={styles.fundTagStatusText}>Active</Text>
                </View>
              </View>
              <Text style={styles.fundName}>{currentFund.title}</Text>
            </View>
          </View>
          <AppButton
            label="Change Fund"
            variant="primary"
            style={styles.changeFundButton}
            textStyle={styles.changeFundButtonText}
            onPress={() => router.push('/(funds)/list')}
          />
        </AppCard>

        <AppCard style={styles.card}>
          <View style={styles.cardHeaderRow}>
            <Text style={styles.sectionTitle}>Personal Information</Text>
            <Pressable
              style={styles.iconButton}
              onPress={() => setShowPersonalInfo((value) => !value)}
            >
              <Ionicons
                name={showPersonalInfo ? 'eye-off' : 'eye'}
                size={18}
                color={styles.mutedIcon.color}
              />
            </Pressable>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Phone Number</Text>
            <Text style={styles.infoValue}>
              {showPersonalInfo ? '99788767' : '••••••••'}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Date of Birth</Text>
            <Text style={styles.infoValue}>
              {showPersonalInfo ? '1993.05.04' : '••••.••.••'}
            </Text>
          </View>
          <View style={[styles.infoRow, styles.infoRowTop]}>
            <Text style={styles.infoLabel}>Address</Text>
            <Text style={styles.infoValueLong}>
              {showPersonalInfo
                ? 'УБ, Чингэлтэй, 2-р хороо 2-р 40 мангат гудамж хаяа 30 байр, 23 тоот'
                : 'Hidden'}
            </Text>
          </View>
        </AppCard>

        <AppCard style={[styles.card, styles.currentFundCard]}>
          <Text style={[styles.sectionTitle, styles.currentFundTitle]}>
            Contracts
          </Text>
          <View style={styles.contractsRow}>
            <View style={styles.contractsMiniCard}>
              <View style={styles.contractsMiniHeader}>
                <Text style={styles.contractsLabel}>Pending Contracts</Text>
                <View
                  style={[
                    styles.contractsPendingBadge,
                    isPendingZero && styles.contractsZeroBadge,
                  ]}
                >
                  <Text
                    style={[
                      styles.badgeWarningText,
                      isPendingZero && styles.contractsZeroText,
                    ]}
                  >
                    {pendingContracts}
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <AppButton
            label="View All Contracts"
            variant="primary"
            style={styles.mutedActionButton}
            textStyle={styles.mutedActionButtonText}
          />
        </AppCard>

        <AppCard style={[styles.card, styles.currentFundCard, styles.bankAccountCard]}>
          <Text style={[styles.sectionTitle, styles.bankAccountTitle]}>
            Bank Account
          </Text>
          <View style={styles.bankCountBadge}>
            <Text style={styles.countPillText}>1</Text>
          </View>
          <View style={styles.contractsRow}>
            <View style={styles.contractsMiniCard}>
              <View style={styles.contractsMiniHeader}>
                <View style={styles.bankHeaderLeft}>
                  <View style={styles.bankLogo}>
                    <Text style={styles.bankLogoText}>G</Text>
                  </View>
                  <Text style={styles.bankMiniName}>GOLOMT BANK</Text>
                </View>
                <Pressable
                  style={styles.bankMiniEditButton}
                  onPress={() => router.push('/bank-account')}
                >
                  <Ionicons name="create" size={18} color={Colors.ink} />
                </Pressable>
              </View>
              <Text style={styles.bankMiniNumber}>3105108996</Text>
            </View>
          </View>
          <AppButton
            label="Add Bank Account"
            variant="primary"
            style={styles.mutedActionButton}
            textStyle={styles.mutedActionButtonText}
            onPress={() => router.push('/add-bank-account')}
          />
        </AppCard>

        <AppCard style={[styles.card, styles.accountNotifCard]}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.listRow}>
            <View style={styles.listLeft}>
              <Ionicons name="notifications" size={20} color={styles.mutedIcon.color} />
              <Text style={styles.listText}>Notifications</Text>
            </View>
            <View style={styles.chevronCircle}>
              <Ionicons name="chevron-forward" size={16} color={styles.mutedIcon.color} />
            </View>
          </View>
        </AppCard>

        <AppCard style={[styles.card, styles.securityCard]}>
          <Text style={styles.sectionTitle}>Security & Privacy</Text>
          <Pressable
            style={styles.listRow}
            onPress={() => router.push('/security-settings')}
          >
            <View style={styles.listLeft}>
              <Ionicons name="lock-closed" size={20} color={styles.mutedIcon.color} />
              <Text style={styles.listText}>Security Settings</Text>
            </View>
            <View style={styles.chevronCircle}>
              <Ionicons name="chevron-forward" size={16} color={styles.mutedIcon.color} />
            </View>
          </Pressable>
        </AppCard>

        <AppCard style={[styles.card, styles.supportCard]}>
          <Text style={styles.sectionTitle}>Support</Text>
          <Pressable
            style={styles.listRow}
            onPress={() => router.push('/help-support')}
          >
            <View style={styles.listLeft}>
              <Ionicons name="help-circle" size={20} color={styles.mutedIcon.color} />
              <Text style={styles.listText}>Help & Support</Text>
            </View>
            <View style={styles.chevronCircle}>
              <Ionicons name="chevron-forward" size={16} color={styles.mutedIcon.color} />
            </View>
          </Pressable>
          <View style={[styles.listRow, styles.aboutRow]}>
            <View style={styles.listLeft}>
              <Ionicons name="information-circle" size={20} color={styles.mutedIcon.color} />
              <Text style={styles.listText}>About</Text>
            </View>
            <View style={styles.chevronCircle}>
              <Ionicons name="chevron-forward" size={16} color={styles.mutedIcon.color} />
            </View>
          </View>
        </AppCard>

        <AppCard style={[styles.card, styles.logoutCard]}>
          <View style={styles.listRow}>
            <View style={styles.listLeft}>
              <Ionicons name="log-out" size={20} color={styles.logoutText.color} />
              <Text style={styles.logoutText}>Logout</Text>
            </View>
          </View>
        </AppCard>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#020202',
  },
  pageTitle: {
    fontSize: 32,
    fontFamily: Fonts.display,
    color: '#FFFFFF',
    marginTop: Spacing.lg,
  },
  stack: {
    marginTop: Spacing.lg,
    gap: 3,
  },
  summaryRow: {
    marginTop: Spacing.md,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: Radii.lg,
    backgroundColor: '#0B0B0B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  summaryValue: {
    fontSize: 14,
    fontFamily: Fonts.bodySemi,
    color: '#FFFFFF',
  },
  summaryValueHighlight: {
    fontSize: 14,
    fontFamily: Fonts.bodySemi,
    color: '#D7FB43',
  },
  summaryLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.6)',
  },
  summaryDivider: {
    width: 1,
    height: 26,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  card: {
    backgroundColor: '#0B0B0B',
    borderWidth: 0,
    borderColor: 'transparent',
    padding: 20,
  },
  currentFundCard: {
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  profileCard: {
    paddingVertical: 22,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  avatar: {
    height: 68,
    width: 68,
    borderRadius: Radii.pill,
    backgroundColor: '#141414',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#D7FB43',
    fontSize: 28,
    fontFamily: Fonts.bodySemi,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontFamily: Fonts.bodySemi,
    color: '#FFFFFF',
  },
  profileEmail: {
    marginTop: 6,
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: Fonts.bodySemi,
    color: '#FFFFFF',
  },
  currentFundTitle: {
    marginLeft: 12,
  },
  bankAccountTitle: {
    marginLeft: 12,
  },
  badge: {
    backgroundColor: '#D7FB43',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: Radii.pill,
  },
  badgeText: {
    fontSize: 11,
    fontFamily: Fonts.bodySemi,
    color: '#0B0B0B',
  },
  badgeSmall: {
    alignSelf: 'flex-start',
    backgroundColor: '#D7FB43',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  badgeTextSmall: {
    fontSize: 10,
    fontFamily: Fonts.bodySemi,
    color: '#0B0B0B',
  },
  badgeWarning: {
    backgroundColor: 'rgba(242,163,74,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  badgeWarningText: {
    fontSize: 10,
    fontFamily: Fonts.bodySemi,
    color: '#F2A34A',
  },
  contractsPendingBadge: {
    height: 26,
    width: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(242,163,74,0.2)',
  },
  contractsZeroBadge: {
    backgroundColor: '#D7FB43',
  },
  contractsZeroText: {
    color: '#0B0B0B',
  },
  fundTagStatus: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.pill,
    backgroundColor: '#D7FB43',
  },
  fundTagStatusText: {
    fontSize: 10,
    fontFamily: Fonts.bodySemi,
    color: '#0B0B0B',
  },
  fundRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.md,
  },
  fundMiniCard: {
    flex: 1,
    backgroundColor: '#0F0F0F',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    marginRight: 0,
  },
  fundMiniHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  fundTag: {
    backgroundColor: '#1A1A1A',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  fundTagText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontFamily: Fonts.bodySemi,
  },
  fundName: {
    fontSize: 14,
    color: '#FFFFFF',
    fontFamily: Fonts.bodyThin,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(255,255,255,0.12)',
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  listLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    flex: 1,
  },
  listText: {
    fontSize: 15,
    color: '#FFFFFF',
    fontFamily: Fonts.body,
  },
  changeFundButton: {
    marginTop: Spacing.sm,
    width: '100%',
    backgroundColor: '#C7C7C7',
    borderWidth: 0,
  },
  changeFundButtonText: {
    color: '#0B0B0B',
  },
  mutedActionButton: {
    marginTop: Spacing.sm,
    width: '100%',
    backgroundColor: '#2A2A2A',
    borderWidth: 0,
  },
  mutedActionButtonText: {
    color: Colors.ink,
  },
  contractsRow: {
    marginTop: 0,
  },
  contractsMiniCard: {
    backgroundColor: '#0F0F0F',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    marginTop: 16,
  },
  contractsMiniHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  contractsLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    fontFamily: Fonts.body,
  },
  contractsBadge: {
    backgroundColor: '#1A1A1A',
    height: 26,
    minWidth: 26,
    paddingHorizontal: 8,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contractsBadgeText: {
    fontSize: 12,
    fontFamily: Fonts.bodySemi,
    color: '#FFFFFF',
  },
  bankMiniName: {
    fontSize: 13,
    color: '#FFFFFF',
    fontFamily: Fonts.bodySemi,
  },
  bankMiniNumber: {
    marginTop: 6,
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
  },
  bankHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  bankLogo: {
    height: 24,
    width: 24,
    borderRadius: 12,
    backgroundColor: '#1A1A1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankLogoText: {
    fontSize: 12,
    fontFamily: Fonts.bodySemi,
    color: '#D7FB43',
  },
  iconCircle: {
    height: 28,
    width: 28,
    borderRadius: 14,
    backgroundColor: '#1A1A1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chevronCircle: {
    height: 26,
    width: 26,
    borderRadius: 13,
    backgroundColor: '#1A1A1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconButton: {
    height: 28,
    width: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  infoRowStatus: {
    marginTop: 16,
  },
  infoRowTop: {
    alignItems: 'flex-start',
  },
  infoLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
    maxWidth: '40%',
  },
  infoValue: {
    fontSize: 13,
    color: '#FFFFFF',
    fontFamily: Fonts.bodySemi,
  },
  infoValueLong: {
    fontSize: 13,
    color: '#FFFFFF',
    fontFamily: Fonts.body,
    textAlign: 'right',
    maxWidth: '60%',
  },
  countPill: {
    backgroundColor: '#C7C7C7',
    height: 26,
    width: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countPillText: {
    fontSize: 12,
    fontFamily: Fonts.bodySemi,
    color: '#0B0B0B',
  },
  bankAccountCard: {
    position: 'relative',
  },
  bankCountBadge: {
    position: 'absolute',
    top: 12,
    right: 18,
    height: 26,
    width: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#C7C7C7',
  },
  bankMiniEditButton: {
    height: 30,
    width: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1A1A1A',
  },
  supportCard: {
    paddingBottom: 10,
  },
  securityCard: {
    paddingBottom: 10,
  },
  aboutRow: {
    paddingTop: 5,
  },
  accountNotifCard: {
    paddingBottom: 10,
  },
  logoutCard: {
    backgroundColor: '#0B0B0B',
    paddingVertical: 10,
  },
  logoutText: {
    fontSize: 15,
    fontFamily: Fonts.bodySemi,
    color: '#FF5A5A',
  },
  mutedIcon: {
    color: 'rgba(255,255,255,0.6)',
  },
});


