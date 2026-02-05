import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { AppCard, AppScreen } from '@/components/ui';
import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';

export default function HelpSupportScreen() {
  return (
    <AppScreen showGlow={false} style={styles.screen}>
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={22} color={Colors.ink} />
        </Pressable>
        <Text style={styles.headerTitle}>Help & Support</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <AppCard style={styles.card}>
          <Text style={styles.cardTitle}>Contact Us</Text>
        </AppCard>

        <AppCard style={styles.card}>
          <Text style={styles.cardTitle}>Frequently Asked Questions</Text>
          <Text style={styles.cardMuted}>No FAQs available</Text>
        </AppCard>

        <AppCard style={styles.card}>
          <Text style={styles.cardTitle}>Resources</Text>
          <Text style={styles.cardMuted}>No resources available</Text>
        </AppCard>

        <AppCard style={styles.card}>
          <Pressable
            style={styles.feedbackRow}
            onPress={() => router.push('/send-feedback')}
          >
            <View style={styles.feedbackLeft}>
              <View style={styles.feedbackIcon}>
                <Ionicons name="chatbubble-ellipses" size={18} color={Colors.ink} />
              </View>
              <View>
                <Text style={styles.cardTitle}>Send Feedback</Text>
                <Text style={styles.cardMuted}>Help us improve the app</Text>
              </View>
            </View>
            <View style={styles.chevronCircle}>
              <Ionicons name="chevron-forward" size={16} color={Colors.muted} />
            </View>
          </Pressable>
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
    fontSize: 16,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  cardMuted: {
    marginTop: 8,
    fontSize: 13,
    color: Colors.muted,
  },
  feedbackRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  feedbackLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  feedbackIcon: {
    height: 36,
    width: 36,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  chevronCircle: {
    height: 28,
    width: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
