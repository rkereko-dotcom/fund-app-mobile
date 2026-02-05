import React, { useMemo, useState } from 'react';
import {
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { AppButton, AppCard, AppScreen } from '@/components/ui';
import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';

type Category = {
  id: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
};

export default function SendFeedbackScreen() {
  const { width } = useWindowDimensions();
  const [selectedCategory, setSelectedCategory] = useState<string>('general');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [focusedInput, setFocusedInput] = useState<'subject' | 'message' | null>(null);
  const gridPadding = 20;
  const tileGap = 3;
  const tilesPerRow = 3;
  const contentWidth = width - Spacing.lg * 2 - gridPadding * 2;
  const tileSize = Math.max(
    72,
    Math.floor((contentWidth - tileGap * (tilesPerRow - 1)) / tilesPerRow)
  );
  const categories = useMemo<Category[]>(
    () => [
      { id: 'general', label: 'General', icon: 'radio-button-off' },
      { id: 'account', label: 'Account', icon: 'person-circle-outline' },
      { id: 'investment', label: 'Investment', icon: 'stats-chart-outline' },
      { id: 'wallet', label: 'Wallet', icon: 'card-outline' },
      { id: 'technical', label: 'Technical', icon: 'options-outline' },
      { id: 'other', label: 'Other', icon: 'ellipsis-horizontal' },
    ],
    []
  );

  return (
    <AppScreen showGlow={false} style={styles.screen}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color={Colors.ink} />
        </Pressable>
        <Text style={styles.headerTitle}>Send Feedback</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <AppCard style={styles.cardCategory}>
          <Text style={styles.cardTitle}>Category</Text>
          <View style={styles.categoryGrid}>
            {categories.map((item, index) => {
              const isActive = selectedCategory === item.id;
              const isRowEnd = (index + 1) % tilesPerRow === 0;
              const totalRows = Math.ceil(categories.length / tilesPerRow);
              const lastRowStart = (totalRows - 1) * tilesPerRow;
              const isLastRow = index >= lastRowStart;
              return (
                <Pressable
                  key={item.id}
                  style={[
                    styles.categoryTile,
                    isActive && styles.categoryTileActive,
                    {
                      width: tileSize,
                      height: tileSize,
                      marginRight: isRowEnd ? 0 : tileGap,
                      marginBottom: isLastRow ? 0 : tileGap,
                    },
                  ]}
                  onPress={() => setSelectedCategory(item.id)}
                >
                  <Ionicons
                    name={item.icon}
                    size={22}
                    color={isActive ? '#0B0B0B' : Colors.muted}
                  />
                  <Text style={[styles.categoryLabel, isActive && styles.categoryLabelActive]}>
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </AppCard>

        <AppCard style={styles.card}>
          <Text style={styles.cardTitle}>Details</Text>

          <Text style={styles.inputLabel}>Subject</Text>
          <TextInput
            placeholder="Brief description of your feedback..."
            placeholderTextColor={Colors.muted}
            style={[
              styles.input,
              focusedInput === 'subject' && styles.inputFocused,
              Platform.OS === 'web' && styles.inputWeb,
            ]}
            value={subject}
            onChangeText={setSubject}
            onFocus={() => setFocusedInput('subject')}
            onBlur={() => setFocusedInput(null)}
          />

          <Text style={[styles.inputLabel, styles.inputLabelSpacing]}>Message</Text>
          <TextInput
            placeholder="Please describe your feedback in detail..."
            placeholderTextColor={Colors.muted}
            style={[
              styles.input,
              styles.messageInput,
              focusedInput === 'message' && styles.inputFocused,
              Platform.OS === 'web' && styles.inputWeb,
            ]}
            multiline
            value={message}
            onChangeText={setMessage}
            onFocus={() => setFocusedInput('message')}
            onBlur={() => setFocusedInput(null)}
          />
          <Text style={styles.characterCount}>{message.length} characters</Text>
        </AppCard>

        <View style={styles.noticeCard}>
          <View style={styles.noticeRow}>
            <Ionicons name="information-circle" size={18} color="rgba(255,255,255,0.7)" />
            <Text style={styles.noticeText}>
              Our support team typically responds within 24-48 hours. For urgent matters,
              please contact us directly.
            </Text>
          </View>
        </View>

        <AppButton
          label="Send Feedback"
          style={styles.sendButton}
          textStyle={styles.sendButtonText}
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
  card: {
    backgroundColor: '#0B0B0B',
    borderWidth: 0,
    padding: 20,
  },
  cardCategory: {
    backgroundColor: '#0B0B0B',
    borderWidth: 0,
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderRadius: Radii.lg,
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  categoryGrid: {
    marginTop: Spacing.md,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    paddingHorizontal: 0,
  },
  categoryTile: {
    borderRadius: Radii.lg,
    backgroundColor: '#121212',
    borderWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  categoryTileActive: {
    backgroundColor: '#D7FB43',
    borderColor: 'rgba(215,251,67,0.6)',
  },
  categoryLabel: {
    fontSize: 13,
    fontFamily: Fonts.bodyMedium,
    color: Colors.muted,
    textAlign: 'center',
  },
  categoryLabelActive: {
    color: '#0B0B0B',
  },
  inputLabel: {
    marginTop: Spacing.lg,
    fontSize: 14,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  inputLabelSpacing: {
    marginTop: Spacing.md,
  },
  input: {
    marginTop: 10,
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
  messageInput: {
    minHeight: 120,
    textAlignVertical: 'top',
  },
  inputWeb: {
    outlineStyle: 'none',
    outlineWidth: 0,
    boxShadow: 'none',
  },
  characterCount: {
    marginTop: 10,
    fontSize: 12,
    color: Colors.muted,
    textAlign: 'right',
  },
  noticeCard: {
    backgroundColor: '#2A2A2A',
    borderRadius: Radii.lg,
    padding: Spacing.lg,
  },
  noticeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  noticeText: {
    flex: 1,
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 18,
  },
  sendButton: {
    marginTop: Spacing.md,
    backgroundColor: '#C7C7C7',
  },
  sendButtonText: {
    color: '#0B0B0B',
  },
});
