import React, { useMemo, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { AppButton, AppScreen } from '@/components/ui';
import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';

export default function AddBankAccountScreen() {
  const [isBankOpen, setIsBankOpen] = useState(false);
  const [selectedBankId, setSelectedBankId] = useState<string | null>(null);
  const [isInputFocused, setIsInputFocused] = useState(false);
  const bankOptions = useMemo(
    () => [
      { id: 'golomt', name: 'GOLOMT BANK', short: 'G' },
      { id: 'khan', name: 'KHAN BANK', short: 'K' },
      { id: 'tdb', name: 'TRADE AND DEVELOPMENT BANK', short: 'T' },
      { id: 'xac', name: 'XACBANK', short: 'X' },
      { id: 'state', name: 'STATE BANK', short: 'S' },
      { id: 'bogd', name: 'BOGD BANK', short: 'B' },
    ],
    []
  );
  const selectedBank = bankOptions.find((bank) => bank.id === selectedBankId) ?? null;

  return (
    <AppScreen showGlow={false} style={styles.screen}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color={Colors.ink} />
        </Pressable>
        <Text style={styles.headerTitle}>Add Bank Account</Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionLabel}>Select Bank</Text>
        <Pressable
          style={[styles.selectRow, isBankOpen && styles.selectRowOpen]}
          onPress={() => setIsBankOpen((value) => !value)}
        >
          {selectedBank ? (
            <View style={styles.selectValueRow}>
              <View style={styles.bankLogo}>
                <Text style={styles.bankLogoText}>{selectedBank.short}</Text>
              </View>
              <Text style={styles.selectValue}>{selectedBank.name}</Text>
            </View>
          ) : (
            <Text style={styles.placeholderText}>Tap to select a bank</Text>
          )}
          <Ionicons
            name={isBankOpen ? 'chevron-up' : 'chevron-down'}
            size={18}
            color={Colors.muted}
          />
        </Pressable>
        {isBankOpen ? (
          <View style={styles.dropdown}>
            <ScrollView
              style={styles.dropdownScroll}
              nestedScrollEnabled
              showsVerticalScrollIndicator={false}
            >
              {bankOptions.map((bank) => {
                const isActive = bank.id === selectedBankId;
                return (
                  <Pressable
                    key={bank.id}
                    style={[styles.dropdownItem, isActive && styles.dropdownItemActive]}
                    onPress={() => {
                      setSelectedBankId(bank.id);
                      setIsBankOpen(false);
                    }}
                  >
                    <View style={styles.dropdownRow}>
                      <View style={styles.bankLogo}>
                        <Text style={styles.bankLogoText}>{bank.short}</Text>
                      </View>
                      <Text
                        style={[
                          styles.dropdownText,
                          isActive && styles.dropdownTextActive,
                        ]}
                      >
                        {bank.name}
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        ) : null}

        <Text style={styles.sectionLabel}>Account Number</Text>
        <View style={styles.inputWrap}>
          <TextInput
            placeholder="Enter account number"
            placeholderTextColor={Colors.muted}
            style={[styles.input, isInputFocused && styles.inputFocused]}
            keyboardType="number-pad"
            onFocus={() => setIsInputFocused(true)}
            onBlur={() => setIsInputFocused(false)}
          />
        </View>

        <AppButton
          label="Add Bank Account"
          style={styles.submitButton}
          textStyle={styles.submitButtonText}
        />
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
  content: {
    marginTop: Spacing.xl,
    gap: Spacing.lg,
  },
  sectionLabel: {
    fontSize: 14,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  selectRow: {
    backgroundColor: '#0B0B0B',
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectRowOpen: {
    borderColor: 'rgba(255,255,255,0.2)',
  },
  placeholderText: {
    fontSize: 14,
    color: Colors.muted,
    fontFamily: Fonts.body,
  },
  selectValue: {
    fontSize: 12,
    color: Colors.ink,
    fontFamily: Fonts.bodySemi,
  },
  selectValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dropdown: {
    marginTop: 8,
    backgroundColor: '#0B0B0B',
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    overflow: 'hidden',
  },
  dropdownScroll: {
    maxHeight: 200,
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  dropdownItemActive: {
    backgroundColor: '#121212',
  },
  dropdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dropdownText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    fontFamily: Fonts.body,
  },
  dropdownTextActive: {
    color: Colors.ink,
    fontFamily: Fonts.bodySemi,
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
  inputWrap: {
    backgroundColor: 'transparent',
    borderRadius: Radii.md,
    borderWidth: 0,
  },
  input: {
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#0B0B0B',
    fontSize: 14,
    color: Colors.ink,
    fontFamily: Fonts.body,
    ...Platform.select({
      web: {
        outlineStyle: 'none',
        outlineWidth: 0,
        outlineColor: 'transparent',
      },
    }),
  },
  inputFocused: {
    borderColor: 'rgba(255,255,255,0.12)',
  },
  submitButton: {
    marginTop: Spacing.md,
    backgroundColor: '#3A3A3A',
  },
  submitButtonText: {
    color: Colors.ink,
  },
});
