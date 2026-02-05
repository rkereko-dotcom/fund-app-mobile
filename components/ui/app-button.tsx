import React, { useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';

import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';

type Variant = 'primary' | 'secondary' | 'ghost';

type AppButtonProps = {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  leftIcon?: React.ReactNode;
  pressScale?: number;
};

export function AppButton({
  label,
  onPress,
  variant = 'primary',
  style,
  textStyle,
  leftIcon,
  pressScale,
}: AppButtonProps) {
  const scaleValue = useRef(new Animated.Value(1)).current;
  const animateTo = (toValue: number) => {
    Animated.spring(scaleValue, {
      toValue,
      useNativeDriver: true,
      speed: 20,
      bounciness: 6,
    }).start();
  };

  return (
    <Animated.View
      style={[
        pressScale ? { transform: [{ scale: scaleValue }] } : null,
      ]}
    >
      <Pressable
        onPress={onPress}
        onPressIn={pressScale ? () => animateTo(pressScale) : undefined}
        onPressOut={pressScale ? () => animateTo(1) : undefined}
        style={[styles.base, styles[variant], style]}
      >
        <View style={styles.content}>
          {leftIcon ? <View style={styles.iconWrap}>{leftIcon}</View> : null}
          <Text style={[styles.text, styles[`${variant}Text`], textStyle]}>
            {label}
          </Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 14,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: '#2A2A2A',
  },
  secondary: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  text: {
    fontSize: 14,
    fontFamily: Fonts.bodySemi,
  },
  primaryText: {
    color: Colors.ink,
  },
  secondaryText: {
    color: Colors.ink,
  },
  ghostText: {
    color: Colors.copper,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    marginRight: 8,
  },
});
