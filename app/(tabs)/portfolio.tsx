import React, { useEffect, useMemo, useState } from 'react';
import {
  LayoutChangeEvent,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, {
  Circle,
  Defs,
  FeGaussianBlur,
  Filter,
  LinearGradient as SvgLinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
  SvgXml,
} from 'react-native-svg';

import { AppCard, AppPill, AppScreen } from '@/components/ui';
import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';
import { useCurrentFund } from '@/lib/fund-store';

const walletLogoXml = `
<svg width="158" height="131" viewBox="0 0 158 131" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_1428_5552)">
<path d="M92.8799 0H59.1895C26.4695 0 0.0292969 23.78 0.0292969 53V77.1799C0.0292969 100.59 16.7693 120.42 40.0293 127.57L42.7695 112.77V112.5C42.9792 111.016 43.7178 109.657 44.8496 108.674C45.9814 107.691 47.4306 107.15 48.9297 107.15H100.279C101.781 107.147 103.234 107.687 104.369 108.67C105.505 109.653 106.247 111.013 106.459 112.5V112.77L107.93 120.63C112.75 117.558 117.091 113.791 120.81 109.45V130.45H157.039V57.6599C157.129 25.7099 128.34 0 92.8799 0ZM26.3994 75.6899C26.3981 75.9797 26.3399 76.2664 26.2275 76.5334C26.1151 76.8005 25.9504 77.0426 25.7441 77.2461C25.5379 77.4496 25.294 77.6105 25.0254 77.7192C24.7568 77.828 24.4694 77.8825 24.1797 77.8799H21.2598C20.971 77.8825 20.6845 77.8277 20.417 77.7188C20.1495 77.6098 19.9059 77.4489 19.7012 77.2451C19.4965 77.0414 19.3348 76.7989 19.2246 76.532C19.1144 76.265 19.0582 75.9788 19.0596 75.6899V59.26C19.0569 58.9694 19.1113 58.6811 19.2207 58.4119C19.3301 58.1426 19.4917 57.8978 19.6963 57.6914C19.9008 57.485 20.1449 57.321 20.4131 57.2092C20.6813 57.0974 20.9692 57.0398 21.2598 57.0398H24.1797C24.7677 57.0424 25.3303 57.2774 25.7461 57.6931C26.1619 58.1089 26.3968 58.672 26.3994 59.26V75.6899ZM121.52 76.4099C121.527 82.1272 119.405 87.6422 115.566 91.8796C111.728 96.1171 106.45 98.773 100.76 99.3298C92.7598 100.11 83.9894 100.61 74.6494 100.61C65.3094 100.61 56.5898 100.11 48.5498 99.3298C42.8633 98.7684 37.5888 96.1103 33.7549 91.8733C29.9209 87.6363 27.8018 82.124 27.8096 76.4099V56.6599C27.8043 50.9475 29.9251 45.4375 33.7588 41.2026C37.5925 36.9678 42.8651 34.3113 48.5498 33.75C49.5498 33.64 50.5498 33.56 51.5498 33.48C52.1498 33.41 52.7799 33.3698 53.3799 33.3298L54.7295 33.21C55.1995 33.21 55.6792 33.1499 56.1592 33.0999C56.6392 33.0499 57.159 33.04 57.709 33H57.9199C58.9199 32.92 59.9199 32.8798 60.9199 32.8098L62.1299 32.75L65.8398 32.5898C66.1498 32.5898 66.4595 32.5898 66.7695 32.5898H67.6797L69.0898 32.53H70.6299H70.8193C71.3093 32.53 71.8196 32.53 72.3096 32.53H74.1797V24.8999C72.9895 24.7813 71.8852 24.2263 71.0801 23.3418C70.275 22.4573 69.8258 21.3059 69.8193 20.1099C69.818 19.4752 69.9423 18.8466 70.1846 18.26C70.4268 17.6734 70.7827 17.1404 71.2314 16.6917C71.6802 16.2429 72.2132 15.887 72.7998 15.6448C73.3864 15.4025 74.0148 15.2787 74.6494 15.28C75.2859 15.2774 75.917 15.4002 76.5059 15.6416C77.0947 15.883 77.6296 16.2384 78.0811 16.687C78.5325 17.1357 78.8916 17.6687 79.1367 18.2561C79.3818 18.8435 79.5085 19.4734 79.5098 20.1099C79.5045 21.2868 79.0711 22.4217 78.291 23.303C77.5109 24.1843 76.4371 24.7519 75.2695 24.8999V32.53H77.1396C77.6197 32.53 78.1394 32.53 78.6094 32.53H78.7998H80.3291L81.7695 32.5898H82.6797C82.9897 32.5898 83.2794 32.5898 83.6094 32.5898L87.3193 32.75L88.499 32.8098C89.499 32.8798 90.499 32.92 91.499 33H91.6895C92.2295 33 92.7493 33.0799 93.2393 33.0999C93.7293 33.1199 94.2399 33.17 94.6699 33.21L96.0195 33.3298C96.6395 33.3298 97.2396 33.41 97.8496 33.48C98.8496 33.56 99.8496 33.64 100.85 33.75C106.538 34.3066 111.815 36.9612 115.653 41.1965C119.491 45.4319 121.614 50.9444 121.609 56.6599L121.52 76.4099ZM130.27 75.6899C130.27 75.9784 130.212 76.2639 130.102 76.5303C129.991 76.7966 129.828 77.0385 129.624 77.2419C129.42 77.4454 129.177 77.6066 128.91 77.7161C128.643 77.8255 128.358 77.8812 128.069 77.8799H125.13C124.548 77.8799 123.989 77.6494 123.577 77.239C123.165 76.8286 122.932 76.2717 122.93 75.6899V59.26C122.93 58.6747 123.16 58.113 123.572 57.6973C123.984 57.2815 124.545 57.0451 125.13 57.0398H128.069C128.655 57.0451 129.214 57.2815 129.626 57.6973C130.038 58.113 130.27 58.6747 130.27 59.26V75.6899Z" fill="white"/>
<path d="M95.6103 80.2303C100.487 80.2303 104.44 76.277 104.44 71.4003C104.44 66.5236 100.487 62.5703 95.6103 62.5703C90.7336 62.5703 86.7803 66.5236 86.7803 71.4003C86.7803 76.277 90.7336 80.2303 95.6103 80.2303Z" fill="#C6F221"/>
<path d="M67.7207 86.2197C67.7207 88.0762 68.4578 89.8567 69.7705 91.1694C71.0833 92.4822 72.8642 93.2197 74.7207 93.2197C76.5772 93.2197 78.3572 92.4822 79.6699 91.1694C80.9827 89.8567 81.7207 88.0762 81.7207 86.2197H67.7207Z" fill="#C6F221"/>
<path d="M53.7207 62.5596C51.3788 62.5596 49.1325 63.4901 47.4766 65.146C45.8206 66.8019 44.8906 69.0478 44.8906 71.3897C44.8893 72.5501 45.1164 73.6993 45.5596 74.7717C46.0027 75.8442 46.6526 76.8189 47.4727 77.6399C48.2927 78.4609 49.2669 79.1123 50.3389 79.5566C51.4108 80.001 52.5603 80.2297 53.7207 80.2297C54.8829 80.2311 56.0342 80.0034 57.1084 79.5598C58.1826 79.1163 59.1587 78.4654 59.9815 77.6445C60.8042 76.8237 61.4574 75.8489 61.9033 74.7756C62.3493 73.7024 62.5788 72.5519 62.5801 71.3897C62.5748 69.0442 61.6388 66.7968 59.9775 65.1411C58.3163 63.4855 56.0661 62.5569 53.7207 62.5596Z" fill="#C6F221"/>
</g>
<defs>
<clipPath id="clip0_1428_5552">
<rect width="157.12" height="130.46" fill="white"/>
</clipPath>
</defs>
</svg>
`;

export default function PortfolioScreen() {
  const currentFund = useCurrentFund();
  const insets = useSafeAreaInsets();
  const headerOffset = 56 + insets.top;
  const [progressValue, setProgressValue] = useState(0.13);
  const progressLabel = `${Math.round(progressValue * 100)}%`;
  const hasGrowth = false;
  const chartPath = hasGrowth
    ? 'M0 98 C 80 98, 150 96, 205 82 C 245 68, 270 45, 320 38'
    : 'M0 78 L320 78';
  const chartDotY = hasGrowth ? 38 : 78;
  const [trackWidth, setTrackWidth] = useState(0);
  const [labelWidth, setLabelWidth] = useState(0);
  const [chartLayoutY, setChartLayoutY] = useState(0);
  const [chartLayoutHeight, setChartLayoutHeight] = useState(120);
  const [chartLayoutX, setChartLayoutX] = useState(0);
  const [chartLayoutWidth, setChartLayoutWidth] = useState(320);
  const [summaryWidth, setSummaryWidth] = useState(0);
  const [summaryHeight, setSummaryHeight] = useState(0);
  const labelLeft = Math.max(
    0,
    Math.min(trackWidth - labelWidth, trackWidth * progressValue - labelWidth / 2)
  );

  useEffect(() => {
    const timer = setTimeout(() => setProgressValue(0.66), 500);
    return () => clearTimeout(timer);
  }, []);

  const onTrackLayout = (event: LayoutChangeEvent) => {
    setTrackWidth(event.nativeEvent.layout.width);
  };

  const onLabelLayout = (event: LayoutChangeEvent) => {
    setLabelWidth(event.nativeEvent.layout.width);
  };
  const onChartLayout = (event: LayoutChangeEvent) => {
    const { x, y, width, height } = event.nativeEvent.layout;
    setChartLayoutX(x);
    setChartLayoutY(y);
    setChartLayoutWidth(width);
    setChartLayoutHeight(height);
  };

  const onSummaryLayout = (event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    setSummaryWidth(width);
    setSummaryHeight(height);
  };

  const summaryGlow = useMemo(() => {
    if (!summaryWidth || !summaryHeight || !chartLayoutHeight || !chartLayoutWidth) {
      return null;
    }
    const viewBoxHeight = 120;
    const viewBoxWidth = 320;
    const dotYRatio = chartDotY / viewBoxHeight;
    const dotXRatio = (viewBoxWidth - 3.5) / viewBoxWidth;
    const dotY = chartLayoutY + chartLayoutHeight * dotYRatio;
    const dotX = chartLayoutX + chartLayoutWidth * dotXRatio;
    return {
      x: Math.max(0, Math.min(summaryWidth, dotX)),
      y: Math.max(0, Math.min(summaryHeight, dotY)),
      r: summaryWidth * 0.01,
    };
  }, [
    chartDotY,
    chartLayoutHeight,
    chartLayoutWidth,
    chartLayoutX,
    chartLayoutY,
    summaryHeight,
    summaryWidth,
  ]);

  const trendingItems = [
    { symbol: 'CLAWD', mcap: '36.4M MCap', change: '+460.19%', icon: 'flame' },
    { symbol: 'BNKR', mcap: '521M MCap', change: '+68.85%', icon: 'rocket' },
    { symbol: 'EMBER', mcap: '2.66M MCap', change: '+2,703.66%', icon: 'flash' },
    { symbol: 'SHARK', mcap: '186K MCap', change: '+265.36%', icon: 'leaf' },
    { symbol: 'PENG', mcap: '113M MCap', change: '+37.76%', icon: 'snow' },
    { symbol: 'COP', mcap: '14.6M MCap', change: '+29.80%', icon: 'sparkles' },
    { symbol: 'USOR', mcap: '9.2M MCap', change: '+118.20%', icon: 'planet' },
    { symbol: 'CORG', mcap: '4.1M MCap', change: '+56.41%', icon: 'paw' },
    { symbol: 'WAVE', mcap: '71.3M MCap', change: '+92.07%', icon: 'water' },
    { symbol: 'GOLD', mcap: '230M MCap', change: '+12.48%', icon: 'star' },
  ];
  const trendingRows = [
    trendingItems.slice(0, 10),
    trendingItems.slice(2).concat(trendingItems.slice(0, 2)),
    trendingItems.slice(4).concat(trendingItems.slice(0, 4)),
  ];

  const headerLayer = (
    <View
      pointerEvents="box-none"
      style={[styles.headerLayer, { height: headerOffset, paddingTop: insets.top }]}
    >
      <View pointerEvents="none" style={[styles.headerGlass, { height: headerOffset }]}>
        <BlurView intensity={35} tint="dark" style={StyleSheet.absoluteFillObject} />
        <View style={styles.headerGlassTint} />
      </View>
      <View style={styles.fixedLogoRow}>
        <Pressable style={styles.walletLogo} onPress={() => router.push('/')}>
          <SvgXml xml={walletLogoXml} width={30} height={26} />
        </Pressable>
        <Pressable style={styles.profileButton} onPress={() => router.push('/profile')}>
          <Ionicons name="person-outline" size={22} color={Colors.ink} />
        </Pressable>
      </View>
    </View>
  );

  return (
    <AppScreen showGlow={false} background={headerLayer} headerSpacerHeight={0}>
      <View style={[styles.portfolioTopSpacer, { height: headerOffset }]} />
      <View style={styles.summaryWrap} onLayout={onSummaryLayout}>
        {summaryGlow ? (
          <View pointerEvents="none" style={styles.summaryGlow}>
            <Svg width={summaryWidth} height={summaryHeight}>
              <Defs>
                <RadialGradient
                  id="summaryGlow"
                  cx={summaryGlow.x}
                  cy={summaryGlow.y}
                  rx={summaryGlow.r}
                  ry={summaryGlow.r}
                  gradientUnits="userSpaceOnUse"
                >
                  <Stop offset="0" stopColor="#2E634A" stopOpacity="0.85" />
                  <Stop offset="0.35" stopColor="#0C202B" stopOpacity="0.6" />
                  <Stop offset="0.7" stopColor="#050C10" stopOpacity="0.4" />
                  <Stop offset="1" stopColor="#000000" stopOpacity="0" />
                </RadialGradient>
                <Filter id="summaryBlur" x="-160%" y="-160%" width="420%" height="420%">
                  <FeGaussianBlur stdDeviation={summaryGlow.r * 1.6} />
                </Filter>
              </Defs>
              <Rect
                x="0"
                y="0"
                width={summaryWidth}
                height={summaryHeight}
                fill="url(#summaryGlow)"
              />
              <Rect
                x="0"
                y="0"
                width={summaryWidth}
                height={summaryHeight}
                fill="url(#summaryGlow)"
                filter="url(#summaryBlur)"
                opacity="0.28"
              />
            </Svg>
          </View>
        ) : null}
        <AppCard style={styles.summaryCard}>
          <View style={styles.summaryInner}>
            <Text style={styles.cardLabel}>Total Portfolio Value</Text>
            <Text style={styles.cardValue}>MNT 99,993,580.55</Text>

          <View style={styles.progressWrapper} onLayout={onTrackLayout}>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${progressValue * 100}%` }]} />
            </View>
            <View style={[styles.progressLabelWrap, { left: labelLeft }]}>
              <Text style={styles.progressText} onLayout={onLabelLayout}>
                {progressLabel}
              </Text>
            </View>
          </View>

          <View style={styles.chartArea} onLayout={onChartLayout}>
            <Svg width="100%" height="120" viewBox="0 0 320 120">
              <Defs>
                <SvgLinearGradient
                  id="chartLineGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                  gradientUnits="userSpaceOnUse"
                >
                  <Stop offset="0%" stopColor={Colors.copper} stopOpacity="0" />
                  <Stop offset="20%" stopColor={Colors.copper} stopOpacity="0.2" />
                  <Stop offset="50%" stopColor={Colors.copper} stopOpacity="0.5" />
                  <Stop offset="90%" stopColor={Colors.copper} stopOpacity="1" />
                </SvgLinearGradient>
              </Defs>
              <Path
                d={chartPath}
                stroke="url(#chartLineGradient)"
                strokeWidth={3}
                strokeLinecap="round"
                fill="none"
              />
              <Circle cx="320" cy={chartDotY} r="3.5" fill={Colors.copper} />
            </Svg>
          </View>

          <View style={styles.cardRow}>
            <View style={styles.deltaRow}>
              <View style={styles.deltaIcon}>
                <Ionicons name="arrow-up" size={12} color={Colors.copper} />
              </View>
              <Text style={styles.deltaText}>$0.00 (0.00%) Today</Text>
            </View>
            <Text style={styles.cardMuted}>Cost Basis: MNT 99,993,580.55</Text>
          </View>
          </View>
        </AppCard>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Holdings</Text>
        <Text style={styles.sectionMeta}>1 fund</Text>
      </View>

      <Pressable
        onPress={() =>
          router.push({ pathname: '/(funds)/detail', params: { fundId: currentFund.id } })
        }
      >
        <LinearGradient
          colors={['rgba(24,78,64,0.5)', 'rgba(12,58,72,0.5)', 'rgba(8,18,24,0.5)']}
          start={{ x: 0.07, y: 0.25 }}
          end={{ x: 0.93, y: 0.75 }}
          style={styles.holdingsCard}
        >
          <View style={styles.holdingHeader}>
            <Text style={styles.holdingTitle}>{currentFund.title}</Text>
            <AppPill label="Active" tone="success" />
          </View>
          <Text style={styles.holdingMeta}>7,882 units - Avg cost MNT 12,686.32</Text>
          <View style={styles.holdingRow}>
            <View>
              <Text style={styles.holdingLabel}>Current NAV</Text>
              <Text style={styles.holdingValue}>{currentFund.nav}</Text>
            </View>
            <View>
              <Text style={styles.holdingLabel}>Value</Text>
              <Text style={styles.holdingValue}>MNT 99,993,580.55</Text>
            </View>
          </View>
        </LinearGradient>
      </Pressable>

      <View style={styles.trendingHeader}>
        <Text style={styles.trendingTitle}>Trending</Text>
        <View style={styles.trendingInfo}>
          <Ionicons name="information-circle" size={16} color={Colors.muted} />
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.trendingScroll}
      >
        <View style={styles.trendingGrid}>
          {trendingRows.map((row, rowIndex) => (
            <View key={`row-${rowIndex}`} style={styles.trendingRowList}>
              {row.map((item, itemIndex) => (
                <View key={`${item.symbol}-${itemIndex}`} style={styles.trendingItem}>
                  <View style={styles.trendingRow}>
              <View style={styles.trendingAvatar}>
                <Ionicons name={item.icon as any} size={14} color={Colors.ink} />
              </View>
                    <Text style={styles.trendingSymbol} numberOfLines={1}>
                      {item.symbol}
                    </Text>
                    <Text style={styles.trendingMeta} numberOfLines={1}>
                      {item.mcap}
                    </Text>
                    <Text style={styles.trendingChange}>{item.change}</Text>
                  </View>
                </View>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>

      <Text style={styles.discoverMore}>Discover more →</Text>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  headerLayer: {
    position: 'absolute',
    top: 0,
    left: Spacing.lg,
    right: Spacing.lg,
    height: 56,
    zIndex: 120,
    elevation: 120,
  },
  headerGlass: {
    position: 'absolute',
    top: 0,
    left: -Spacing.lg,
    right: -Spacing.lg,
    height: 56,
  },
  headerGlassTint: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(2,2,2,0.95)',
  },
  fixedLogoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
  },
  walletLogo: {
    height: 40,
    width: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileButton: {
    height: 40,
    width: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  portfolioTopSpacer: {
    height: 56,
  },
  bell: {
    height: 36,
    width: 36,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(11,11,11,0.6)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryCard: {
    backgroundColor: 'transparent',
    borderWidth: 0,
    padding: 0,
  },
  summaryWrap: {
    position: 'relative',
    marginBottom: 12,
    marginHorizontal: -Spacing.lg,
  },
  summaryGlow: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  summaryInner: {
    paddingTop: Spacing.xxl,
    paddingBottom: 5,
    paddingHorizontal: Spacing.lg,
    zIndex: 1,
  },
  cardLabel: {
    fontSize: 14,
    color: Colors.ink,
    fontFamily: Fonts.bodySemi,
  },
  cardValue: {
    fontSize: 28,
    marginTop: Spacing.sm,
    fontFamily: Fonts.body,
    color: Colors.ink,
  },
  progressWrapper: {
    marginTop: Spacing.md,
    position: 'relative',
    paddingBottom: 22,
    width: '80%',
    alignSelf: 'flex-start',
  },
  progressTrack: {
    height: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.05)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.copper,
    borderRadius: 999,
  },
  progressLabelWrap: {
    position: 'absolute',
    top: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  progressText: {
    fontSize: 12,
    color: Colors.muted,
    fontFamily: Fonts.bodyMedium,
  },
  chartArea: {
    marginTop: Spacing.md,
  },
  deltaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  deltaIcon: {
    height: 18,
    width: 18,
    borderRadius: 9,
    backgroundColor: 'rgba(215,251,67,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deltaText: {
    color: Colors.copper,
    fontFamily: Fonts.body,
    fontSize: 12,
  },
  cardMuted: {
    color: Colors.muted,
    fontSize: 12,
  },
  cardRow: {
    marginTop: Spacing.xl,
  },
  sectionHeader: {
    marginTop: 12,
    marginBottom: Spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: Fonts.display,
    color: Colors.ink,
  },
  sectionMeta: {
    fontSize: 12,
    color: Colors.muted,
  },
  holdingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  holdingsCard: {
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    borderWidth: 0,
  },
  holdingTitle: {
    fontSize: 16,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
    flex: 1,
  },
  holdingMeta: {
    marginTop: Spacing.sm,
    color: Colors.muted,
    fontSize: 12,
  },
  holdingRow: {
    marginTop: Spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  holdingLabel: {
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    color: Colors.muted,
    fontFamily: Fonts.bodyMedium,
  },
  holdingValue: {
    marginTop: 4,
    fontSize: 14,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  trendingHeader: {
    marginTop: Spacing.xxl,
    marginBottom: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  trendingTitle: {
    fontSize: 16,
    fontFamily: Fonts.display,
    color: Colors.ink,
  },
  trendingInfo: {
    height: 22,
    width: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  trendingScroll: {
    paddingRight: 12,
  },
  trendingGrid: {
    rowGap: 8,
  },
  trendingRowList: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendingItem: {
    minHeight: 38,
    borderRadius: Radii.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    backgroundColor: 'rgba(0,0,0,0.35)',
    paddingHorizontal: 3,
    paddingVertical: 3,
    justifyContent: 'center',
    alignSelf: 'flex-start',
    marginRight: 12,
    paddingRight: 12,
  },
  trendingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minWidth: 0,
    flexWrap: 'wrap',
    rowGap: 6,
  },
  trendingAvatar: {
    height: 28,
    width: 28,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  trendingSymbol: {
    fontSize: 13,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  trendingMeta: {
    fontSize: 11,
    color: Colors.muted,
  },
  trendingChange: {
    fontSize: 13,
    color: Colors.copper,
    fontFamily: Fonts.bodySemi,
  },
  discoverMore: {
    marginTop: Spacing.md,
    fontSize: 14,
    color: Colors.ink,
    fontFamily: Fonts.bodyMedium,
  },
});

