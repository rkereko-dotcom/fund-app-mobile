import React from 'react';
import { Pressable, StyleProp, StyleSheet, Text, TextStyle, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Colors, Fonts, Spacing } from '@/constants/theme';

type AppHeaderProps = {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  right?: React.ReactNode;
  titleStyle?: StyleProp<TextStyle>;
  subtitleStyle?: StyleProp<TextStyle>;
  stacked?: boolean;
};

export function AppHeader({
  title,
  subtitle,
  onBack,
  right,
  titleStyle,
  subtitleStyle,
  stacked = false,
}: AppHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={[styles.left, stacked ? styles.leftStacked : null]}>
        {onBack ? (
          <Pressable style={styles.backLogoSlot} onPress={onBack}>
            <Ionicons name="chevron-back" size={20} color={Colors.ink} />
          </Pressable>
        ) : null}
        <View>
          <Text style={[styles.title, titleStyle]}>{title}</Text>
          {subtitle ? <Text style={[styles.subtitle, subtitleStyle]}>{subtitle}</Text> : null}
        </View>
      </View>
      {right ? <View>{right}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  leftStacked: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  back: {
    height: 36,
    width: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(11,11,11,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0,
  },
  backLogoSlot: {
    height: 36,
    width: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  backStacked: {
    marginBottom: 2,
  },
  title: {
    fontSize: 24,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  subtitle: {
    fontSize: 12,
    marginTop: 4,
    color: Colors.muted,
    fontFamily: Fonts.body,
  },
});
