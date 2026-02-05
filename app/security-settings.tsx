import React, { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { AppButton, AppCard, AppScreen } from '@/components/ui';
import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';

type FieldKey = 'current' | 'next' | 'confirm' | null;

type StrengthLevel = {
  label: 'Weak' | 'Medium' | 'Strong';
  color: string;
  textColor: string;
};

const getPasswordStrength = (value: string): StrengthLevel => {
  const length = value.length;
  const hasLower = /[a-z]/.test(value);
  const hasUpper = /[A-Z]/.test(value);
  const hasNumber = /\d/.test(value);
  const hasSymbol = /[^A-Za-z0-9]/.test(value);
  const variety = [hasLower, hasUpper, hasNumber, hasSymbol].filter(Boolean).length;
  let score = 0;

  if (length >= 8) score += 1;
  if (length >= 12) score += 1;
  if (variety >= 2) score += 1;
  if (variety >= 3) score += 1;

  if (score >= 4) {
    return { label: 'Strong', color: '#20310A', textColor: '#D7FB43' };
  }
  if (score >= 2) {
    return { label: 'Medium', color: 'rgba(242,163,74,0.22)', textColor: '#F2A34A' };
  }
  return { label: 'Weak', color: 'rgba(238,78,78,0.2)', textColor: '#EE4E4E' };
};

export default function SecuritySettingsScreen() {
  const [focusedField, setFocusedField] = useState<FieldKey>(null);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNext, setShowNext] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isPasswordChanged, setIsPasswordChanged] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const strength = getPasswordStrength(newPassword);
  const getPasswordFlags = (value: string) => {
    let hasLower = false;
    let hasUpper = false;
    let hasNumber = false;
    let hasSymbol = false;

    for (const char of value) {
      if (/[0-9]/.test(char)) {
        hasNumber = true;
        continue;
      }
      const lower = char.toLowerCase();
      const upper = char.toUpperCase();
      if (lower !== upper) {
        if (char === lower) hasLower = true;
        if (char === upper) hasUpper = true;
        continue;
      }
      if (!/\s/.test(char)) {
        hasSymbol = true;
      }
    }

    return { hasLower, hasUpper, hasNumber, hasSymbol };
  };
  const { hasLower, hasUpper, hasNumber, hasSymbol } = getPasswordFlags(newPassword);
  const isLongEnough = newPassword.length >= 12;
  const hasUpperLower = hasLower && hasUpper;
  const renderRequirement = (label: string, met: boolean) => (
    <View style={styles.requirementRow}>
      <View
        style={[styles.requirementBullet, met && styles.requirementBulletMet]}
      />
      <Text style={[styles.requirementsText, met && styles.requirementsTextMet]}>
        {label}
      </Text>
    </View>
  );

  return (
    <AppScreen showGlow={false} style={styles.screen}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color={Colors.ink} />
        </Pressable>
        <Text style={styles.headerTitle}>Security Settings</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <AppCard style={styles.card}>
          <Text style={styles.cardTitle}>Change Password</Text>
          <Text style={styles.cardSubtitle}>
            Enter your current password and choose a new password
          </Text>

          <View style={styles.inputBlock}>
            <Text style={styles.inputLabel}>Current Password</Text>
            <View
              style={[
                styles.inputRow,
                focusedField === 'current' && styles.inputRowFocused,
              ]}
            >
              <TextInput
                placeholder="Enter current password"
                placeholderTextColor={Colors.muted}
                style={[styles.input, Platform.OS === 'web' && styles.inputWeb]}
                secureTextEntry={!showCurrent}
                value={currentPassword}
                onChangeText={(value) => {
                  setCurrentPassword(value);
                  setIsPasswordChanged(false);
                }}
                onFocus={() => setFocusedField('current')}
                onBlur={() => setFocusedField(null)}
              />
              <Pressable
                style={styles.eyeButton}
                onPress={() => setShowCurrent((value) => !value)}
              >
                <Ionicons
                  name={showCurrent ? 'eye-off' : 'eye'}
                  size={18}
                  color={Colors.muted}
                />
              </Pressable>
            </View>
          </View>

          <View style={styles.inputBlock}>
            <Text style={styles.inputLabel}>New Password</Text>
            <View
              style={[
                styles.inputRow,
                focusedField === 'next' && styles.inputRowFocused,
              ]}
            >
              <TextInput
                placeholder="Enter new password (min 8 characters)"
                placeholderTextColor={Colors.muted}
                style={[styles.input, Platform.OS === 'web' && styles.inputWeb]}
                secureTextEntry={!showNext}
                value={newPassword}
                onChangeText={(value) => {
                  setNewPassword(value);
                  setIsPasswordChanged(false);
                }}
                onFocus={() => setFocusedField('next')}
                onBlur={() => setFocusedField(null)}
              />
              <Pressable
                style={styles.eyeButton}
                onPress={() => setShowNext((value) => !value)}
              >
                <Ionicons
                  name={showNext ? 'eye-off' : 'eye'}
                  size={18}
                  color={Colors.muted}
                />
              </Pressable>
            </View>
          </View>

          <View style={styles.inputBlock}>
            <Text style={styles.inputLabel}>Confirm New Password</Text>
            <View
              style={[
                styles.inputRow,
                focusedField === 'confirm' && styles.inputRowFocused,
              ]}
            >
              <TextInput
                placeholder="Re-enter new password"
                placeholderTextColor={Colors.muted}
                style={[styles.input, Platform.OS === 'web' && styles.inputWeb]}
                secureTextEntry={!showConfirm}
                value={confirmPassword}
                onChangeText={(value) => {
                  setConfirmPassword(value);
                  setIsPasswordChanged(false);
                }}
                onFocus={() => setFocusedField('confirm')}
                onBlur={() => setFocusedField(null)}
              />
              <Pressable
                style={styles.eyeButton}
                onPress={() => setShowConfirm((value) => !value)}
              >
                <Ionicons
                  name={showConfirm ? 'eye-off' : 'eye'}
                  size={18}
                  color={Colors.muted}
                />
              </Pressable>
            </View>
          </View>

          {focusedField === 'next' || newPassword.length > 0 ? (
            <>
              <Text style={styles.requirementsTitle}>Strong requirements:</Text>
              {renderRequirement('12+ characters', isLongEnough)}
              {renderRequirement('Upper & lower case', hasUpperLower)}
              {renderRequirement('Number', hasNumber)}
              {renderRequirement('Symbol', hasSymbol)}
              <View style={styles.strengthRow}>
                <Text style={styles.strengthLabel}>Strength</Text>
                <View style={[styles.strengthBadge, { backgroundColor: strength.color }]}>
                  <Text style={[styles.strengthText, { color: strength.textColor }]}>
                    {strength.label}
                  </Text>
                </View>
              </View>
            </>
          ) : null}

          <View style={styles.buttonRow}>
            <AppButton
              label="Clear"
              variant="secondary"
              style={styles.clearButton}
              textStyle={styles.clearButtonText}
              onPress={() => {
                setCurrentPassword('');
                setNewPassword('');
                setConfirmPassword('');
                setFocusedField(null);
                setIsPasswordChanged(false);
              }}
            />
            <AppButton
              label={isPasswordChanged ? 'Password changed' : 'Change Password'}
              style={[styles.changeButton, isPasswordChanged && styles.changeButtonSuccess]}
              textStyle={[
                styles.changeButtonText,
                isPasswordChanged && styles.changeButtonTextSuccess,
              ]}
              pressScale={0.97}
              onPress={() => setIsPasswordChanged(true)}
            />
          </View>
        </AppCard>

        <AppCard style={styles.card}>
          <Text style={styles.cardTitle}>Security Tips</Text>
          <View style={styles.tipsList}>
            <Text style={styles.tipText}>
              1. Use a unique password that you don't use for other accounts
            </Text>
            <Text style={styles.tipText}>
              2. Mix uppercase, lowercase, numbers, and special characters
            </Text>
            <Text style={styles.tipText}>
              3. Never share your password with anyone
            </Text>
          </View>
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
    gap: 12,
  },
  card: {
    backgroundColor: '#0B0B0B',
    borderWidth: 0,
    padding: Spacing.lg,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  cardSubtitle: {
    marginTop: 6,
    fontSize: 13,
    color: Colors.muted,
    lineHeight: 19,
  },
  inputBlock: {
    marginTop: Spacing.lg,
    gap: 8,
  },
  inputLabel: {
    fontSize: 14,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    backgroundColor: 'rgba(255,255,255,0.02)',
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
  },
  inputRowFocused: {
    borderColor: 'rgba(255,255,255,0.18)',
  },
  input: {
    flex: 1,
    color: Colors.ink,
    fontSize: 14,
    fontFamily: Fonts.body,
  },
  inputWeb: {
    outlineStyle: 'none',
    outlineWidth: 0,
    boxShadow: 'none',
  },
  eyeButton: {
    marginLeft: 8,
    height: 28,
    width: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  requirementsTitle: {
    marginTop: Spacing.lg,
    fontSize: 13,
    color: Colors.muted,
    fontFamily: Fonts.bodyMedium,
  },
  requirementsText: {
    marginTop: 6,
    fontSize: 13,
    color: Colors.muted,
  },
  requirementsTextMet: {
    color: Colors.copper,
  },
  requirementRow: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  requirementBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  requirementBulletMet: {
    backgroundColor: Colors.copper,
  },
  strengthRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  strengthLabel: {
    fontSize: 13,
    color: Colors.muted,
  },
  strengthBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  strengthText: {
    fontSize: 12,
    fontFamily: Fonts.bodySemi,
  },
  buttonRow: {
    marginTop: Spacing.lg,
    flexDirection: 'row',
    gap: 12,
    alignSelf: 'flex-start',
    justifyContent: 'flex-start',
    width: '100%',
  },
  clearButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderColor: 'rgba(255,255,255,0.12)',
    paddingVertical: 10,
    paddingHorizontal: 12,
    minWidth: 0,
  },
  clearButtonText: {
    color: Colors.ink,
  },
  changeButton: {
    flex: 1,
    backgroundColor: '#2A2A2A',
    paddingVertical: 10,
    paddingHorizontal: 12,
    minWidth: 0,
  },
  changeButtonSuccess: {
    backgroundColor: '#D7FB43',
  },
  changeButtonText: {
    color: Colors.ink,
  },
  changeButtonTextSuccess: {
    color: '#0B0B0B',
  },
  tipsList: {
    marginTop: Spacing.md,
    gap: 12,
  },
  tipText: {
    fontSize: 14,
    color: Colors.muted,
    lineHeight: 20,
  },
});
