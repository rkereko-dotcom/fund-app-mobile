import React, { useMemo, useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { AppButton, AppCard, AppScreen } from '@/components/ui';
import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';
import { useCurrentFund } from '@/lib/fund-store';

export default function CreateOrderScreen() {
  const currentFund = useCurrentFund();
  const [orderType, setOrderType] = useState<'purchase' | 'redemption'>('purchase');
  const [amount, setAmount] = useState('');
  const [focused, setFocused] = useState(false);
  const navText = currentFund?.nav ?? 'MNT 100.00';
  const minInvestment = currentFund?.minInvestment ?? 'MNT 10,000.00';
  const actionLabel =
    orderType === 'purchase' ? 'Create Purchase Order' : 'Create Redemption Order';
  const amountLabel =
    orderType === 'purchase' ? 'Purchase Amount (MNT)' : 'Units to Redeem';
  const amountPlaceholder = orderType === 'purchase' ? 'Enter amount' : 'Enter units';
  const showMaxButton = orderType === 'purchase';

  const fundStats = useMemo(
    () => [
      { label: 'Current NAV:', value: navText },
      { label: 'Min. Investment:', value: minInvestment },
    ],
    [minInvestment, navText]
  );

  return (
    <AppScreen showGlow={false} style={styles.screen}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color={Colors.ink} />
        </Pressable>
        <Text style={styles.headerTitle}>Create Order</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <AppCard style={[styles.card, styles.balanceCard]}>
          <Text style={styles.balanceLabel}>Available Balance</Text>
          <Text style={styles.balanceValue}>MNT 10,000,000.00</Text>
        </AppCard>

        <AppCard style={styles.card}>
          <Text style={styles.fundTitle}>{currentFund.title}</Text>
          <View style={styles.fundStats}>
            {fundStats.map((item) => (
              <View key={item.label} style={styles.fundRow}>
                <Text style={styles.fundLabel}>{item.label}</Text>
                <Text style={styles.fundValue}>{item.value}</Text>
              </View>
            ))}
          </View>
        </AppCard>

        <AppCard style={styles.card}>
          <Text style={styles.sectionTitle}>Order Type</Text>
          <View style={styles.typeRow}>
            <Pressable
              style={[
                styles.typePill,
                orderType === 'purchase' && styles.typePillActive,
              ]}
              onPress={() => setOrderType('purchase')}
            >
              <Text
                style={[
                  styles.typeText,
                  orderType === 'purchase' && styles.typeTextActive,
                ]}
              >
                Purchase
              </Text>
            </Pressable>
            <Pressable
              style={[
                styles.typePill,
                orderType === 'redemption' && styles.typePillActive,
              ]}
              onPress={() => setOrderType('redemption')}
            >
              <Text
                style={[
                  styles.typeText,
                  orderType === 'redemption' && styles.typeTextActive,
                ]}
              >
                Redemption
              </Text>
            </Pressable>
          </View>
        </AppCard>

        <AppCard style={styles.card}>
          <Text style={styles.sectionTitle}>Order Details</Text>
          <Text style={styles.inputLabel}>{amountLabel}</Text>
          <View style={styles.amountRow}>
            <TextInput
              placeholder={amountPlaceholder}
              placeholderTextColor={Colors.muted}
              style={[
                styles.input,
                focused && styles.inputFocused,
                Platform.OS === 'web' && styles.inputWeb,
              ]}
              keyboardType="number-pad"
              value={amount}
              onChangeText={setAmount}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
            />
            {showMaxButton ? (
              <Pressable style={styles.maxButton}>
                <Text style={styles.maxButtonText}>Max</Text>
              </Pressable>
            ) : null}
          </View>
          <Text style={styles.helperText}>Current NAV: {navText} per unit</Text>
          <AppButton
            label={actionLabel}
            style={styles.submitButton}
            textStyle={styles.submitButtonText}
          />
        </AppCard>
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
  balanceCard: {
    backgroundColor: '#0B0B0B',
  },
  balanceLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
  },
  balanceValue: {
    marginTop: 10,
    fontSize: 26,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  fundTitle: {
    fontSize: 20,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  fundStats: {
    marginTop: Spacing.md,
    gap: 10,
  },
  fundRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fundLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
  },
  fundValue: {
    fontSize: 13,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  typeRow: {
    marginTop: Spacing.md,
    flexDirection: 'row',
    gap: 12,
  },
  typePill: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: Radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0B0B0B',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  typePillActive: {
    backgroundColor: '#C7C7C7',
    borderColor: 'transparent',
  },
  typeText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    fontFamily: Fonts.bodyMedium,
  },
  typeTextActive: {
    color: '#0B0B0B',
    fontFamily: Fonts.bodySemi,
  },
  inputLabel: {
    marginTop: Spacing.md,
    fontSize: 14,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  amountRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  input: {
    flex: 1,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    backgroundColor: 'rgba(255,255,255,0.02)',
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    fontSize: 14,
    fontFamily: Fonts.body,
    color: Colors.ink,
  },
  inputFocused: {
    borderColor: 'rgba(255,255,255,0.18)',
  },
  inputWeb: {
    outlineStyle: 'none',
    outlineWidth: 0,
    boxShadow: 'none',
  },
  maxButton: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: Radii.md,
    backgroundColor: '#0B0B0B',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  maxButtonText: {
    fontSize: 14,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  helperText: {
    marginTop: 10,
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
  },
  submitButton: {
    marginTop: Spacing.lg,
    backgroundColor: '#C7C7C7',
  },
  submitButtonText: {
    color: '#0B0B0B',
  },
});
