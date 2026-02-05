import React from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  ScrollView,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, {
  Circle,
  Defs,
  FeGaussianBlur,
  Filter,
  Mask,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

import { Colors, Spacing } from '@/constants/theme';

type AppScreenProps = {
  children: React.ReactNode;
  scroll?: boolean;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  glowCenterXRatio?: number;
  glowCenterRatio?: number;
  onScroll?: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
  scrollEventThrottle?: number;
  showGlow?: boolean;
  background?: React.ReactNode;
  stickyHeaderIndices?: number[];
  footerSpacerHeight?: number;
  headerSpacerHeight?: number;
};

export function AppScreen({
  children,
  scroll = true,
  style,
  contentStyle,
  glowCenterXRatio,
  glowCenterRatio,
  onScroll,
  scrollEventThrottle = 16,
  showGlow = true,
  background,
  stickyHeaderIndices,
  footerSpacerHeight = 170,
  headerSpacerHeight = 56,
}: AppScreenProps) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const glowRadius = width * 0.32;
  const glowCenterX = width * (glowCenterXRatio ?? 0.5);
  const glowCenterY = height * (glowCenterRatio ?? 0.30);
  const spacerHeight = footerSpacerHeight ? footerSpacerHeight + insets.bottom : 0;
  const headerSpacer = headerSpacerHeight ?? 0;
  const headerPaddingStyle = headerSpacer ? { paddingTop: headerSpacer } : null;

  const Glow = (
    <View pointerEvents="none" style={styles.glowLayer}>
      <Svg width={width} height={height} style={StyleSheet.absoluteFillObject}>
        <Defs>
          <RadialGradient
            id="bgGlow"
            cx={glowCenterX}
            cy={glowCenterY}
            rx={glowRadius}
            ry={glowRadius}
            gradientUnits="userSpaceOnUse"
          >
            <Stop offset="0.0" stopColor="#2E634A" stopOpacity="0.6" />
            <Stop offset="0.22" stopColor="#1C3F3C" stopOpacity="0.5" />
            <Stop offset="0.45" stopColor="#0C202B" stopOpacity="0.36" />
            <Stop offset="0.7" stopColor="#050C10" stopOpacity="0.3" />
            <Stop offset="0.85" stopColor="#000000" stopOpacity="0.55" />
            <Stop offset="1" stopColor="#000000" stopOpacity="0.9" />
          </RadialGradient>
          <RadialGradient
            id="blurMaskGradient"
            cx={glowCenterX}
            cy={glowCenterY}
            rx={glowRadius * 1.05}
            ry={glowRadius * 1.05}
            gradientUnits="userSpaceOnUse"
          >
            <Stop offset="0" stopColor="#ffffff" stopOpacity="1" />
            <Stop offset="0.6" stopColor="#ffffff" stopOpacity="0.85" />
            <Stop offset="0.85" stopColor="#ffffff" stopOpacity="0.35" />
            <Stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </RadialGradient>
          <Filter id="bgBlur" x="-90%" y="-90%" width="280%" height="280%">
            <FeGaussianBlur stdDeviation="110" />
          </Filter>
          <Mask id="blurMask">
            <Rect x="0" y="0" width={width} height={height} fill="url(#blurMaskGradient)" />
          </Mask>
        </Defs>
        <Rect x="0" y="0" width={width} height={height} fill="url(#bgGlow)" />
        <Rect
          x="0"
          y="0"
          width={width}
          height={height}
          fill="url(#bgGlow)"
          filter="url(#bgBlur)"
          mask="url(#blurMask)"
          opacity="0.65"
        />
      </Svg>
    </View>
  );

  if (scroll) {
    return (
      <SafeAreaView style={[styles.safe, style]}>
        {showGlow ? Glow : null}
        <ScrollView
          contentContainerStyle={[styles.scrollContent, headerPaddingStyle, contentStyle]}
          showsVerticalScrollIndicator={false}
          onScroll={onScroll}
          scrollEventThrottle={scrollEventThrottle}
          stickyHeaderIndices={stickyHeaderIndices}
          bounces
          alwaysBounceVertical
          decelerationRate="fast"
          style={Platform.OS === 'web' ? styles.webScroll : undefined}
        >
          {children}
          {spacerHeight ? <View style={{ height: spacerHeight }} /> : null}
        </ScrollView>
        {background}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, style]}>
      {showGlow ? Glow : null}
      <View style={[styles.viewContent, headerPaddingStyle, contentStyle]}>{children}</View>
      {background}
    </SafeAreaView>
  );
}

const styles = {
  safe: {
    flex: 1,
    backgroundColor: Colors.paper,
  },
  glowLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  viewContent: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  webScroll: {
    overscrollBehavior: 'contain',
    WebkitOverflowScrolling: 'touch',
  },
};
