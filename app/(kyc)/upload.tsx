import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import { AppButton, AppCard, AppHeader, AppScreen } from '@/components/ui';
import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';

export default function UploadDocumentScreen() {
  const { doc } = useLocalSearchParams<{ doc?: string }>();
  const docKey = Array.isArray(doc) ? doc[0] : doc;

  const docConfig = {
    dan: {
      title: 'DAN Verification (e-Mongolia)',
      instruction:
        'Please complete DAN verification through e-Mongolia. Ensure your account details match your national ID.',
    },
    'id-front': {
      title: 'National ID (Front)',
      instruction:
        'Take a clear photo of the front of your National ID. Ensure all text is readable, the card fills most of the frame, and there is no glare.',
    },
    'id-back': {
      title: 'National ID (Back)',
      instruction:
        'Take a clear photo of the back of your National ID. Ensure all text is readable, the card fills most of the frame, and there is no glare.',
    },
    selfie: {
      title: 'Selfie Photo',
      instruction:
        'Take a clear selfie. Make sure your face is fully visible, well-lit, and there is no blur.',
    },
  } as const;

  const activeDoc = docKey && docConfig[docKey as keyof typeof docConfig]
    ? docConfig[docKey as keyof typeof docConfig]
    : docConfig['id-front'];

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/welcome');
    }
  };

  return (
    <AppScreen style={styles.screen} showGlow={false} headerSpacerHeight={0}>
      <AppHeader title="" onBack={handleBack} />

      <View style={styles.headerText}>
        <Text style={styles.title}>{activeDoc.title}</Text>
        <Text style={styles.subtitle}>Follow the capture instructions</Text>
      </View>

      <AppCard style={styles.card}>
        <Text style={styles.sectionTitle}>Instructions</Text>
        <Text style={styles.sectionText}>{activeDoc.instruction}</Text>
      </AppCard>

      <AppCard style={styles.card}>
        <Text style={styles.sectionTitle}>Selected Photo</Text>
        <View style={styles.preview} />
        <Text style={styles.fileName}>IMG_0001.JPG</Text>
      </AppCard>

      <View style={styles.actions}>
        <AppButton label="Change Photo" variant="secondary" />
        <AppButton label="Upload Document" style={styles.primaryAction} textStyle={styles.primaryActionText} />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#000000',
  },
  headerText: {
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: 24,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 12,
    color: Colors.muted,
    fontFamily: Fonts.body,
  },
  card: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 13,
    fontFamily: Fonts.bodySemi,
    marginBottom: Spacing.sm,
    color: Colors.ink,
  },
  sectionText: {
    fontSize: 12,
    color: Colors.muted,
    lineHeight: 18,
  },
  preview: {
    height: 140,
    borderRadius: Radii.md,
    backgroundColor: Colors.surface,
    marginBottom: Spacing.sm,
  },
  fileName: {
    fontSize: 11,
    textAlign: 'center',
    color: Colors.muted,
    marginBottom: Spacing.md,
  },
  actions: {
    flexDirection: 'row',
    gap: Spacing.sm,
    flexWrap: 'wrap',
  },
  primaryAction: {
    backgroundColor: Colors.ink,
  },
  primaryActionText: {
    color: Colors.paper,
  },
});
