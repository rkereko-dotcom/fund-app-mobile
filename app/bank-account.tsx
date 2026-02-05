import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { AppButton, AppCard, AppScreen } from '@/components/ui';
import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';

export default function BankAccountScreen() {
  const [isEditing, setIsEditing] = useState(false);
  const [accountNumber, setAccountNumber] = useState('3105108996');
  const [accountBackup, setAccountBackup] = useState('3105108996');
  const verificationStatus: 'pending' | 'approved' = 'approved';
  const [isFocused, setIsFocused] = useState(false);

  const handleToggleEdit = () => {
    if (isEditing) {
      setIsEditing(false);
      return;
    }
    setAccountBackup(accountNumber);
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setAccountNumber(accountBackup);
    setIsEditing(false);
  };

  return (
    <AppScreen showGlow={false} style={styles.screen}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color={Colors.ink} />
        </Pressable>
        <Text style={styles.headerTitle}>Bank Account</Text>
        <View style={styles.headerSpacer} />
      </View>

      <AppCard style={styles.accountCard}>
        <View style={styles.bankHeaderRow}>
          <View style={styles.bankLogo}>
            <Text style={styles.bankLogoText}>G</Text>
          </View>
          <Text style={styles.bankName}>GOLOMT BANK</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Account Number</Text>
          {isEditing ? (
            <TextInput
              value={accountNumber}
              onChangeText={setAccountNumber}
              keyboardType="number-pad"
              style={[styles.accountInput, isFocused && styles.accountInputFocused]}
              placeholder="Enter account number"
              placeholderTextColor={Colors.muted}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
            />
          ) : (
            <Text style={styles.detailValueStrong}>{accountNumber}</Text>
          )}
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Account Holder</Text>
          <Text style={styles.detailValue}>Рэнчинбат</Text>
        </View>
        <View style={[styles.detailRow, styles.detailRowCompact]}>
          <Text style={styles.detailLabel} />
          <Text style={styles.detailValue}>Пүрэвдорж</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Account Type</Text>
          <Text style={styles.detailValue}>asset</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Verification Status</Text>
          {verificationStatus === 'approved' ? (
            <View style={styles.approvedBadge}>
              <Text style={styles.approvedBadgeText}>Approved</Text>
            </View>
          ) : (
            <View style={styles.pendingBadge}>
              <Text style={styles.pendingBadgeText}>Pending</Text>
            </View>
          )}
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Added At</Text>
          <Text style={styles.detailValue}>2026.01.29</Text>
        </View>
      </AppCard>

      <View style={styles.actions}>
        <Pressable
          style={styles.editButton}
          onPress={handleToggleEdit}
        >
          <Ionicons name="settings" size={18} color="#0B0B0B" />
          <Text style={styles.editButtonText}>
            {isEditing ? 'Save Account Number' : 'Edit Account Number'}
          </Text>
        </Pressable>
        {isEditing ? (
          <Pressable style={styles.cancelButton} onPress={handleCancelEdit}>
            <Ionicons name="close" size={18} color={Colors.ink} />
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </Pressable>
        ) : (
          <Pressable style={styles.deleteButton}>
            <Ionicons name="close" size={18} color="#FF5A5A" />
            <Text style={styles.deleteButtonText}>Delete Bank Account</Text>
          </Pressable>
        )}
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
  accountCard: {
    marginTop: Spacing.xl,
    backgroundColor: '#0B0B0B',
    borderWidth: 0,
    paddingVertical: 18,
    paddingHorizontal: 18,
  },
  bankHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: Spacing.lg,
  },
  bankLogo: {
    height: 36,
    width: 36,
    borderRadius: 18,
    backgroundColor: '#1A1A1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankLogoText: {
    fontSize: 16,
    fontFamily: Fonts.bodySemi,
    color: '#D7FB43',
  },
  bankName: {
    fontSize: 18,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  detailRowCompact: {
    paddingTop: 0,
  },
  detailLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
  },
  detailValue: {
    fontSize: 14,
    color: Colors.ink,
    fontFamily: Fonts.body,
  },
  detailValueStrong: {
    fontSize: 15,
    color: Colors.ink,
    fontFamily: Fonts.bodySemi,
  },
  accountInput: {
    width: 150,
    height: 26,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    backgroundColor: '#1A1A1A',
    fontSize: 14,
    color: Colors.ink,
    fontFamily: Fonts.body,
    textAlign: 'right',
    ...Platform.select({
      web: {
        outlineStyle: 'none',
        outlineWidth: 0,
        outlineColor: 'transparent',
      },
    }),
  },
  accountInputFocused: {
    borderColor: 'rgba(255,255,255,0.18)',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pendingBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(242,163,74,0.2)',
  },
  pendingBadgeText: {
    fontSize: 11,
    fontFamily: Fonts.bodySemi,
    color: '#F2A34A',
  },
  approvedBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    backgroundColor: '#D7FB43',
  },
  approvedBadgeText: {
    fontSize: 11,
    fontFamily: Fonts.bodySemi,
    color: '#0B0B0B',
  },
  actions: {
    marginTop: Spacing.lg,
    gap: Spacing.md,
  },
  editButton: {
    borderRadius: 999,
    borderWidth: 0,
    borderColor: 'transparent',
    backgroundColor: '#C7C7C7',
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  editButtonText: {
    fontSize: 14,
    color: '#0B0B0B',
    fontFamily: Fonts.bodySemi,
  },
  deleteButton: {
    borderRadius: 999,
    borderWidth: 0,
    borderColor: 'transparent',
    backgroundColor: '#1A1A1A',
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  deleteButtonText: {
    fontSize: 14,
    color: '#FF5A5A',
    fontFamily: Fonts.bodySemi,
  },
  cancelButton: {
    borderRadius: 999,
    borderWidth: 0,
    borderColor: 'transparent',
    backgroundColor: '#1A1A1A',
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  cancelButtonText: {
    fontSize: 14,
    color: Colors.ink,
    fontFamily: Fonts.bodySemi,
  },
});
