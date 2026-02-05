import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { AppButton, AppCard, AppScreen } from '@/components/ui';
import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';
import { useCurrentFund } from '@/lib/fund-store';

export default function DepositFundsScreen() {
  const currentFund = useCurrentFund();
  const transferReference = 'DEP-AFAVT-00035';
  const depositMin = currentFund?.minInvestment ?? 'MNT 10,000.00';
  const [copiedReference, setCopiedReference] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);
  const referenceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const accountTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (referenceTimer.current) clearTimeout(referenceTimer.current);
      if (accountTimer.current) clearTimeout(accountTimer.current);
    };
  }, []);

  const triggerCopied = (
    setter: React.Dispatch<React.SetStateAction<boolean>>,
    timerRef: React.MutableRefObject<ReturnType<typeof setTimeout> | null>
  ) => {
    setter(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setter(false), 1500);
  };

  const transferDetails = [
    { label: 'Bank Name', value: 'Голомт банк' },
    { label: 'Account Number', value: '3030000000', copy: true },
    { label: 'Account Name', value: 'AF-Avtamata' },
    { label: 'Currency', value: 'MNT' },
  ];

  const notes = [
    `Always include the reference "${transferReference}" in the transfer description`,
    'Deposits are processed during business hours (9AM - 6PM, Mon-Fri)',
    'Contact support if your deposit is not reflected after 2 business days',
  ];

  return (
    <AppScreen showGlow={false} style={styles.screen}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color={Colors.ink} />
        </Pressable>
        <Text style={styles.headerTitle}>Deposit Funds</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <AppCard style={[styles.card, styles.fundCard]}>
          <View style={styles.fundHeaderRow}>
            <Text style={styles.fundSubtitle}>Depositing to</Text>
            <View style={styles.fundShortCodePill}>
              <Text style={styles.fundShortCodeText}>{currentFund.shortCode}</Text>
            </View>
          </View>
          <Text style={styles.fundTitle}>{currentFund.title}</Text>
          <Text style={styles.fundCode}>Fund Code: {currentFund.shortCode}</Text>
        </AppCard>

        <View style={styles.referenceCard}>
          <View style={styles.referenceHeader}>
            <Ionicons name="alert-circle" size={18} color={styles.referenceTitle.color} />
            <Text style={styles.referenceTitle}>Required: Transfer Reference</Text>
          </View>
          <Text style={styles.referenceBody}>
            You MUST include this reference code in your bank transfer description:
          </Text>
          <View style={styles.referenceRow}>
            <Text style={styles.referenceCode}>{transferReference}</Text>
            <Pressable
              style={styles.copyButton}
              onPress={() => triggerCopied(setCopiedReference, referenceTimer)}
            >
              <Ionicons name="copy-outline" size={14} color={Colors.ink} />
              <Text style={styles.copyText}>
                {copiedReference ? 'Copied' : 'Copy'}
              </Text>
            </Pressable>
          </View>
          <Text style={styles.referenceFoot}>
            Without this reference, your deposit cannot be matched to your account.
          </Text>
        </View>

        <AppCard style={styles.card}>
          <Text style={styles.sectionTitle}>Transfer To</Text>
          {transferDetails.map((item) => (
            <View key={item.label} style={styles.detailRow}>
              <Text style={styles.detailLabel}>{item.label}</Text>
              <View style={styles.detailValueRow}>
                <Text
                  style={styles.detailValue}
                  numberOfLines={item.label === 'Account Name' ? 1 : undefined}
                  ellipsizeMode={item.label === 'Account Name' ? 'tail' : undefined}
                >
                  {item.value}
                </Text>
                {item.copy ? (
                  <>
                    <Pressable
                      style={styles.copyMini}
                      onPress={() => triggerCopied(setCopiedAccount, accountTimer)}
                    >
                      <Ionicons
                        name={copiedAccount ? 'checkmark' : 'copy-outline'}
                        size={14}
                        color={Colors.ink}
                      />
                    </Pressable>
                    {copiedAccount ? (
                      <Text style={styles.copiedHint}>Copied</Text>
                    ) : null}
                  </>
                ) : null}
              </View>
            </View>
          ))}
        </AppCard>

        <AppCard style={styles.card}>
          <Text style={styles.sectionTitle}>Deposit Limits</Text>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Minimum Deposit</Text>
            <Text style={styles.detailValue}>{depositMin}</Text>
          </View>
        </AppCard>

        <AppCard style={styles.card}>
          <Text style={styles.sectionTitle}>Instructions</Text>
          <Text style={styles.instructionsText}>
            Шилжүүлэг хийхдээ гүйлгээний утга дээр "{transferReference}" дугаарыг
            заавал бичнэ үү. Энэ дугаараар таны орлогыг автоматаар таних боломжийг
            олгоно.
          </Text>
        </AppCard>

        <AppCard style={styles.card}>
          <Text style={styles.sectionTitle}>Important Notes</Text>
          <View style={styles.noteList}>
            {notes.map((note) => (
              <View key={note} style={styles.noteRow}>
                <View style={styles.noteBullet} />
                <Text style={styles.noteText}>{note}</Text>
              </View>
            ))}
          </View>
        </AppCard>

        <AppButton label="Done" style={styles.doneButton} textStyle={styles.doneButtonText} />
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
  card: {
    backgroundColor: '#0B0B0B',
    borderWidth: 0,
    padding: 20,
  },
  fundCard: {
    backgroundColor: '#0B0B0B',
  },
  fundHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  fundShortCodePill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    backgroundColor: '#1A1A1A',
  },
  fundShortCodeText: {
    fontSize: 11,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  fundSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
  },
  fundTitle: {
    marginTop: 6,
    fontSize: 20,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  fundCode: {
    marginTop: 10,
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
  },
  referenceCard: {
    backgroundColor: 'rgba(215,251,67,0.12)',
    borderRadius: Radii.lg,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(215,251,67,0.5)',
  },
  referenceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  referenceTitle: {
    fontSize: 15,
    fontFamily: Fonts.bodySemi,
    color: '#D7FB43',
  },
  referenceBody: {
    marginTop: 10,
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
  },
  referenceRow: {
    marginTop: 12,
    borderRadius: Radii.md,
    backgroundColor: '#020202',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  referenceCode: {
    fontSize: 18,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
    flex: 1,
  },
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: '#2A2A2A',
  },
  copyText: {
    fontSize: 12,
    color: Colors.ink,
  },
  referenceFoot: {
    marginTop: 10,
    fontSize: 13,
    color: '#D7FB43',
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  detailRow: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
  },
  detailValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
    justifyContent: 'flex-end',
  },
  detailValue: {
    fontSize: 13,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
    flexShrink: 1,
    textAlign: 'right',
  },
  copyMini: {
    height: 28,
    width: 28,
    borderRadius: 8,
    backgroundColor: '#1A1A1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  copiedHint: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.7)',
  },
  instructionsText: {
    marginTop: 12,
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 20,
  },
  noteList: {
    marginTop: 12,
    gap: 10,
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  noteBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.5)',
    marginTop: 6,
  },
  noteText: {
    flex: 1,
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
    lineHeight: 18,
  },
  doneButton: {
    marginTop: Spacing.md,
    backgroundColor: '#C7C7C7',
  },
  doneButtonText: {
    color: '#0B0B0B',
  },
});
