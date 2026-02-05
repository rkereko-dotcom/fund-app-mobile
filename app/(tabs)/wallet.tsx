import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Defs, RadialGradient, Rect, Stop, SvgXml } from 'react-native-svg';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppButton, AppCard, AppScreen } from '@/components/ui';
import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';

export default function WalletScreen() {
  const [tabIndex, setTabIndex] = useState(0);
  const [topSize, setTopSize] = useState({ width: 0, height: 0 });
  const [showMiniHeader, setShowMiniHeader] = useState(false);
  const [miniHeaderHeight, setMiniHeaderHeight] = useState(0);
  const [transactionFilter, setTransactionFilter] = useState<'all' | 'in' | 'out'>('all');
  const [orderFilter, setOrderFilter] = useState<
    'all' | 'pending' | 'executed' | 'settled' | 'canceled'
  >('all');
  const insets = useSafeAreaInsets();
  const headerOffset = 56 + insets.top;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const scrollY = useRef(new Animated.Value(0)).current;
  const isTransactionTab = tabIndex === 0;
  const showMiniOverlay = showMiniHeader && isTransactionTab;
  const miniHeaderSpacer = miniHeaderHeight;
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
  const quickActions = useMemo(
    () => [
      { id: 'action-deposit', label: 'Deposit', icon: 'arrow-down' },
      { id: 'action-withdraw', label: 'Withdraw', icon: 'arrow-up' },
      { id: 'action-orders', label: 'Orders', icon: 'list-outline' },
    ],
    []
  );
  const transactions = [
    {
      id: 'txn-1',
      title: 'Deposit',
      time: 'Jan 26, 2026 - 2:40 AM',
      amount: '+MNT 120,000,000',
      tone: 'success',
    },
    {
      id: 'txn-2',
      title: 'Withdrawal',
      time: 'Jan 27, 2026 - 9:12 AM',
      amount: '-MNT 15,000,000',
      tone: 'warning',
    },
    {
      id: 'txn-3',
      title: 'Dividend',
      time: 'Jan 27, 2026 - 4:20 PM',
      amount: '+MNT 1,250,000',
      tone: 'success',
    },
    {
      id: 'txn-4',
      title: 'Purchase',
      time: 'Jan 28, 2026 - 11:05 AM',
      amount: '-MNT 5,000,000',
      tone: 'warning',
    },
    {
      id: 'txn-5',
      title: 'Interest',
      time: 'Jan 28, 2026 - 6:45 PM',
      amount: '+MNT 320,000',
      tone: 'success',
    },
    {
      id: 'txn-6',
      title: 'Deposit',
      time: 'Jan 29, 2026 - 9:10 AM',
      amount: '+MNT 48,000,000',
      tone: 'success',
    },
    {
      id: 'txn-7',
      title: 'Withdrawal',
      time: 'Jan 29, 2026 - 12:35 PM',
      amount: '-MNT 2,400,000',
      tone: 'warning',
    },
    {
      id: 'txn-8',
      title: 'Dividend',
      time: 'Jan 29, 2026 - 3:05 PM',
      amount: '+MNT 980,000',
      tone: 'success',
    },
    {
      id: 'txn-9',
      title: 'Purchase',
      time: 'Jan 30, 2026 - 10:20 AM',
      amount: '-MNT 7,500,000',
      tone: 'warning',
    },
    {
      id: 'txn-10',
      title: 'Interest',
      time: 'Jan 30, 2026 - 6:30 PM',
      amount: '+MNT 210,000',
      tone: 'success',
    },
    {
      id: 'txn-11',
      title: 'Deposit',
      time: 'Jan 31, 2026 - 9:05 AM',
      amount: '+MNT 12,000,000',
      tone: 'success',
    },
    {
      id: 'txn-12',
      title: 'Withdrawal',
      time: 'Jan 31, 2026 - 1:18 PM',
      amount: '-MNT 1,200,000',
      tone: 'warning',
    },
    {
      id: 'txn-13',
      title: 'Dividend',
      time: 'Feb 1, 2026 - 10:45 AM',
      amount: '+MNT 1,640,000',
      tone: 'success',
    },
    {
      id: 'txn-14',
      title: 'Purchase',
      time: 'Feb 1, 2026 - 4:10 PM',
      amount: '-MNT 3,800,000',
      tone: 'warning',
    },
    {
      id: 'txn-15',
      title: 'Interest',
      time: 'Feb 2, 2026 - 9:55 AM',
      amount: '+MNT 95,000',
      tone: 'success',
    },
  ];
  const orders = [
    {
      id: 'ord-1',
      code: 'ORD-20260125-000026',
      shortCode: 'MF-MISHEEL',
      fund: 'MIsheel Real Estate Fund',
      type: 'Purchase',
      amount: 'MNT 100,000,000.00',
      netAmount: 'MNT 100,000,000.00',
      date: 'Jan 26, 2026',
      status: 'Validated',
      statusKey: 'executed' as const,
    },
    {
      id: 'ord-2',
      code: 'ORD-20260126-000041',
      shortCode: 'GOF-GROWTH',
      fund: 'Growth Opportunities Fund',
      type: 'Purchase',
      amount: 'MNT 25,000,000.00',
      netAmount: 'MNT 25,000,000.00',
      date: 'Jan 27, 2026',
      status: 'Pending',
      statusKey: 'pending' as const,
    },
    {
      id: 'ord-3',
      code: 'ORD-20260128-000058',
      shortCode: 'AF-AVTAMATA',
      fund: 'Автамата Хамтын Нээлттэй ХОС',
      type: 'Redemption',
      amount: 'MNT 8,500,000.00',
      netAmount: 'MNT 8,500,000.00',
      date: 'Jan 28, 2026',
      status: 'Settled',
      statusKey: 'settled' as const,
    },
    {
      id: 'ord-4',
      code: 'ORD-20260129-000072',
      shortCode: 'MF-MISHEEL',
      fund: 'MIsheel Real Estate Fund',
      type: 'Purchase',
      amount: 'MNT 12,000,000.00',
      netAmount: 'MNT 12,000,000.00',
      date: 'Jan 29, 2026',
      status: 'Canceled',
      statusKey: 'canceled' as const,
    },
  ];
  const filteredTransactions = useMemo(() => {
    if (transactionFilter === 'all') return transactions;
    if (transactionFilter === 'in') {
      return transactions.filter((txn) => txn.tone === 'success');
    }
    return transactions.filter((txn) => txn.tone === 'warning');
  }, [transactionFilter, transactions]);
  const filteredOrders = useMemo(() => {
    if (orderFilter === 'all') return orders;
    return orders.filter((order) => order.statusKey === orderFilter);
  }, [orderFilter, orders]);
  const hasTopSize = topSize.width > 0 && topSize.height > 0;
  const minTopSide = Math.min(topSize.width || 0, topSize.height || 0);
  const AnimatedRadialGradient = useMemo(
    () => Animated.createAnimatedComponent(RadialGradient),
    []
  );

  const topGradient = {
    units: hasTopSize ? 'userSpaceOnUse' : 'objectBoundingBox',
    a: {
      cx: hasTopSize ? topSize.width * 0.6 : '60%',
      cy: hasTopSize ? topSize.height * 0.08 : '8%',
      r: hasTopSize ? minTopSide * 0.55 : '55%',
    },
    b: {
      cx: hasTopSize ? topSize.width * 0.95 : '95%',
      cy: hasTopSize ? topSize.height * 0.15 : '15%',
      r: hasTopSize ? minTopSide * 0.65 : '65%',
    },
    b2: {
      cx: hasTopSize ? topSize.width * 0.75 : '75%',
      cy: hasTopSize ? topSize.height * 0.35 : '35%',
      r: hasTopSize ? minTopSide * 0.7 : '70%',
    },
    c: {
      cx: hasTopSize ? topSize.width * 0.4 : '40%',
      cy: hasTopSize ? topSize.height * -0.3 : '-30%',
      r: hasTopSize ? 1 : '1%',
    },
  };

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 12000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: false,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 12000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: false,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [glowAnim]);

  const animatedA = useMemo(() => {
    if (!hasTopSize) return null;
    const shiftX = topSize.width * 0.04;
    const shiftY = topSize.height * 0.13;
    const shiftR = minTopSide * 0.06;
    const baseCx = topSize.width * 0.6;
    const baseCy = topSize.height * 0.17;
    const baseR = minTopSide * 0.55;
    return {
      cx: glowAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [baseCx - shiftX, baseCx + shiftX],
      }),
      cy: glowAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [baseCy - shiftY, baseCy + shiftY],
      }),
      r: glowAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [baseR - shiftR, baseR + shiftR],
      }),
    };
  }, [glowAnim, hasTopSize, minTopSide, topSize.height, topSize.width]);

  const animatedB2 = useMemo(() => {
    if (!hasTopSize) return null;
    const shiftX = topSize.width * 0.1;
    const shiftY = topSize.height * 0.25;
    const shiftR = minTopSide * 0.12;
    const baseCx = topSize.width * 0.8;
    const baseCy = topSize.height * 0.55;
    const baseR = minTopSide * 0.7;
    return {
      cx: glowAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [baseCx - shiftX, baseCx + shiftX],
      }),
      cy: glowAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [baseCy - shiftY, baseCy + shiftY],
      }),
      r: glowAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [baseR - shiftR, baseR + shiftR],
      }),
    };
  }, [glowAnim, hasTopSize, minTopSide, topSize.height, topSize.width]);

  const stickyTitleSize = showMiniHeader ? 12 : 16;
  const miniHeaderThreshold = 200;
  const stickyActionRowStyle = Platform.select({
    web: {
      position: 'sticky' as const,
      top: 0,
      zIndex: 50,
    },
    default: { zIndex: 50 },
  });
  const handleScroll = Animated.event(
    [{ nativeEvent: { contentOffset: { y: scrollY } } }],
    {
      useNativeDriver: false,
      listener: (event) => {
        const y = event.nativeEvent.contentOffset.y;
        if (y > miniHeaderThreshold && !showMiniHeader) {
          setShowMiniHeader(true);
        } else if (y <= miniHeaderThreshold && showMiniHeader) {
          setShowMiniHeader(false);
        }
      },
    }
  );

  const renderActionRow = (compact: boolean) => (
    <View style={[styles.actionRow, compact && styles.actionRowOverlay]}>
      {quickActions.map((action) => {
        const isDeposit = action.id === 'action-deposit';
        const neutralTone = isDeposit ? '#0B0B0B' : '#8C8C8C';
        const iconSize = compact ? 16 : 18;
        return (
          <Pressable
            key={action.id}
            style={[
              styles.actionTile,
              isDeposit && styles.actionTileHighlight,
              {
                height: compact ? 48 : 76,
                paddingVertical: compact ? 10 : 24,
              },
            ]}
            onPress={
              action.id === 'action-orders'
                ? () => setTabIndex(1)
                : action.id === 'action-deposit'
                  ? () => router.push('/deposit-funds')
                  : undefined
            }
          >
            {compact ? (
              <View style={styles.actionContentCompact}>
                <Ionicons
                  name={action.icon as any}
                  size={iconSize}
                  color={neutralTone}
                />
                  <Text
                    style={[
                      styles.actionLabel,
                      styles.actionLabelCompact,
                      isDeposit && styles.actionLabelHighlight,
                      isDeposit && styles.actionLabelBold,
                      !isDeposit && styles.actionLabelMuted,
                    ]}
                  >
                    {action.label}
                  </Text>
              </View>
            ) : (
              <View style={styles.actionContentLarge}>
                <Ionicons
                  name={action.icon as any}
                  size={iconSize}
                  color={neutralTone}
                />
                <Text
                  style={[
                    styles.actionLabel,
                    styles.actionLabelStacked,
                    isDeposit && styles.actionLabelHighlight,
                    isDeposit && styles.actionLabelBold,
                    !isDeposit && styles.actionLabelMuted,
                  ]}
                >
                  {action.label}
                </Text>
              </View>
            )}
          </Pressable>
        );
      })}
    </View>
  );

  const miniHeaderOverlay = isTransactionTab ? (
    <View
      style={[
        styles.miniHeaderOverlay,
        !showMiniOverlay && styles.miniHeaderHidden,
      ]}
      pointerEvents={showMiniOverlay ? 'auto' : 'none'}
      onLayout={(event) => {
        const nextHeight = event.nativeEvent.layout.height;
        if (nextHeight && nextHeight !== miniHeaderHeight) {
          setMiniHeaderHeight(nextHeight);
        }
      }}
    >
      <Text style={styles.stickyMiniAmount}>MNT 120,000,000</Text>
      <Text style={styles.stickyMiniLabel}>Available Balance</Text>
      {renderActionRow(true)}
      <Text style={[styles.stickySectionTitle, styles.stickySectionTitleOverlay, styles.stickySectionTitleCompact]}>
        Recent Transactions
      </Text>
      <View style={[styles.filterRow, styles.filterRowOverlay]}>
        {[
          { key: 'all', label: 'All' },
          { key: 'in', label: 'In' },
          { key: 'out', label: 'Out' },
        ].map((item) => {
          const isActive = transactionFilter === item.key;
          return (
            <Pressable
              key={item.key}
              onPress={() => setTransactionFilter(item.key as 'all' | 'in' | 'out')}
              style={[styles.filterPill, isActive && styles.filterPillActive]}
            >
                <Text style={[styles.filterText, isActive && styles.filterTextActive]}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
      </View>
    </View>
  ) : null;
  const fixedLogo = (
    <View
      pointerEvents="box-none"
      style={[styles.fixedLogoWrap, { height: headerOffset, paddingTop: insets.top }]}
    >
      <View style={styles.fixedLogoRow}>
        {isTransactionTab ? (
          <Pressable style={styles.walletLogo} onPress={() => router.push('/')}>
            <SvgXml xml={walletLogoXml} width={30} height={26} />
          </Pressable>
        ) : (
          <Pressable
            style={styles.backIconWrap}
            onPress={() => setTabIndex(0)}
          >
            <Ionicons name="chevron-back" size={22} color={Colors.ink} />
          </Pressable>
        )}
        <Pressable style={styles.fixedMenuButton} onPress={() => router.push('/profile')}>
          <Ionicons name="person-outline" size={22} color={Colors.ink} />
        </Pressable>
      </View>
    </View>
  );
  const ordersFooterOverlay = !isTransactionTab ? (
    <View pointerEvents="box-none" style={styles.ordersFooterLayer}>
      <View style={styles.ordersFooter}>
        <LinearGradient
          colors={[
            'rgba(2,2,2,1)',
            'rgba(2,2,2,1)',
            'rgba(2,2,2,1)',
            'rgba(2,2,2,0.98)',
            'rgba(2,2,2,0.9)',
            'rgba(2,2,2,0.7)',
            'rgba(2,2,2,0.4)',
            'rgba(2,2,2,0.3)',
            'rgba(2,2,2,0)',
          ]}
          locations={[0, 0.06, 0.12, 0.22, 0.38, 0.56, 0.74, 0.86, 1]}
          start={{ x: 0.5, y: 1 }}
          end={{ x: 0.5, y: 0 }}
          style={StyleSheet.absoluteFillObject}
        />
        <View style={styles.ordersFooterContent}>
          <AppButton
            label="Create New Order"
            style={styles.createOrderButton}
            textStyle={styles.createOrderButtonText}
            onPress={() => router.push('/create-order')}
          />
        </View>
      </View>
    </View>
  ) : null;
  const backgroundLayer = (
    <View pointerEvents="box-none" style={styles.backgroundLayer}>
      <View pointerEvents="none" style={[styles.headerGlass, { height: headerOffset }]}>
        <BlurView intensity={35} tint="dark" style={StyleSheet.absoluteFillObject} />
        <View style={styles.headerGlassTint} />
      </View>
      {miniHeaderOverlay}
      {fixedLogo}
      {ordersFooterOverlay}
    </View>
  );

  return (
    <AppScreen
      showGlow={false}
      style={styles.walletBg}
      background={backgroundLayer}
      stickyHeaderIndices={isTransactionTab ? [2] : undefined}
      scrollEventThrottle={isTransactionTab ? 16 : undefined}
      onScroll={isTransactionTab ? handleScroll : undefined}
      contentStyle={!isTransactionTab ? styles.ordersContent : undefined}
      footerSpacerHeight={320}
      headerSpacerHeight={0}
    >
      <View style={[styles.walletTopSpacer, { height: headerOffset }]} />
      {isTransactionTab ? (
        <View
          style={styles.topSection}
          onLayout={(event) => {
            const { width, height } = event.nativeEvent.layout;
            if (!topSize.width && !topSize.height) {
              setTopSize({ width, height });
            }
          }}
        >
          <Svg
            width={hasTopSize ? topSize.width : '100%'}
            height={hasTopSize ? topSize.height : '100%'}
            style={StyleSheet.absoluteFillObject}
            pointerEvents="none"
          >
            <Defs>
              {hasTopSize && animatedA ? (
                <AnimatedRadialGradient
                  id="walletRadialA"
                  gradientUnits="userSpaceOnUse"
                  cx={animatedA.cx}
                  cy={animatedA.cy}
                  rx={animatedA.r}
                  ry={animatedA.r}
                >
                  <Stop offset="0%" stopColor="#0B4F4A" stopOpacity="0.9" />
                  <Stop offset="45%" stopColor="#0B4F4A" stopOpacity="0.6" />
                  <Stop offset="70%" stopColor="#0B4F4A" stopOpacity="0.2" />
                  <Stop offset="85%" stopColor="#0B4F4A" stopOpacity="0.08" />
                  <Stop offset="100%" stopColor="#0B4F4A" stopOpacity="0" />
                </AnimatedRadialGradient>
              ) : (
                <RadialGradient
                  id="walletRadialA"
                  gradientUnits={topGradient.units}
                  cx={topGradient.a.cx}
                  cy={topGradient.a.cy}
                  rx={topGradient.a.r}
                  ry={topGradient.a.r}
                >
                  <Stop offset="0%" stopColor="#0B4F4A" stopOpacity="0.9" />
                  <Stop offset="45%" stopColor="#0B4F4A" stopOpacity="0.6" />
                  <Stop offset="70%" stopColor="#0B4F4A" stopOpacity="0.2" />
                  <Stop offset="85%" stopColor="#0B4F4A" stopOpacity="0.08" />
                  <Stop offset="100%" stopColor="#0B4F4A" stopOpacity="0" />
                </RadialGradient>
              )}
              <RadialGradient
                id="walletRadialB"
                gradientUnits={topGradient.units}
                cx={topGradient.b.cx}
                cy={topGradient.b.cy}
                rx={topGradient.b.r}
                ry={topGradient.b.r}
              >
                <Stop offset="0%" stopColor="#11B6A0" stopOpacity="0.5" />
                <Stop offset="45%" stopColor="#11B6A0" stopOpacity="0.3" />
                <Stop offset="70%" stopColor="#11B6A0" stopOpacity="0.1" />
                <Stop offset="85%" stopColor="#11B6A0" stopOpacity="0.04" />
                <Stop offset="100%" stopColor="#11B6A0" stopOpacity="0" />
              </RadialGradient>
              {hasTopSize && animatedB2 ? (
                <AnimatedRadialGradient
                  id="walletRadialB2"
                  gradientUnits="userSpaceOnUse"
                  cx={animatedB2.cx}
                  cy={animatedB2.cy}
                  rx={animatedB2.r}
                  ry={animatedB2.r}
                >
                  <Stop offset="0%" stopColor="#0FA89A" stopOpacity="0.5" />
                  <Stop offset="45%" stopColor="#0FA89A" stopOpacity="0.25" />
                  <Stop offset="70%" stopColor="#0FA89A" stopOpacity="0.1" />
                  <Stop offset="85%" stopColor="#0FA89A" stopOpacity="0.04" />
                  <Stop offset="100%" stopColor="#0FA89A" stopOpacity="0" />
                </AnimatedRadialGradient>
              ) : (
                <RadialGradient
                  id="walletRadialB2"
                  gradientUnits={topGradient.units}
                  cx={topGradient.b2.cx}
                  cy={topGradient.b2.cy}
                  rx={topGradient.b2.r}
                  ry={topGradient.b2.r}
                >
                  <Stop offset="0%" stopColor="#0FA89A" stopOpacity="0.5" />
                  <Stop offset="45%" stopColor="#0FA89A" stopOpacity="0.25" />
                  <Stop offset="70%" stopColor="#0FA89A" stopOpacity="0.1" />
                  <Stop offset="85%" stopColor="#0FA89A" stopOpacity="0.04" />
                  <Stop offset="100%" stopColor="#0FA89A" stopOpacity="0" />
                </RadialGradient>
              )}
              <RadialGradient
                id="walletRadialC"
                gradientUnits={topGradient.units}
                cx={topGradient.c.cx}
                cy={topGradient.c.cy}
                rx={topGradient.c.r}
                ry={topGradient.c.r}
              >
                <Stop offset="0%" stopColor="#1BC7A9" stopOpacity="0.6" />
                <Stop offset="35%" stopColor="#1BC7A9" stopOpacity="0.4" />
                <Stop offset="70%" stopColor="#1BC7A9" stopOpacity="0.18" />
                <Stop offset="85%" stopColor="#1BC7A9" stopOpacity="0.08" />
                <Stop offset="100%" stopColor="#1BC7A9" stopOpacity="0" />
              </RadialGradient>
            </Defs>
            <Rect x="0" y="0" width={hasTopSize ? topSize.width : '100%'} height={hasTopSize ? topSize.height : '100%'} fill="url(#walletRadialA)" />
            <Rect x="0" y="0" width={hasTopSize ? topSize.width : '100%'} height={hasTopSize ? topSize.height : '100%'} fill="url(#walletRadialB)" />
            <Rect x="0" y="0" width={hasTopSize ? topSize.width : '100%'} height={hasTopSize ? topSize.height : '100%'} fill="url(#walletRadialB2)" />
            <Rect x="0" y="0" width={hasTopSize ? topSize.width : '100%'} height={hasTopSize ? topSize.height : '100%'} fill="url(#walletRadialC)" />
          </Svg>
          <BlurView
            intensity={60}
            tint="dark"
            style={StyleSheet.absoluteFillObject}
            pointerEvents="none"
          />
          <View style={styles.walletHeaderTextWrap}>
            <Text style={[styles.walletHeaderTitle, styles.walletTextBase]}>
              Wallet
            </Text>
            <Text style={[styles.walletHeaderSubtitle, styles.walletSubtitle]}>
              Manage balance and orders
            </Text>
          </View>
          <View style={styles.balanceContent}>
            <Text style={[styles.walletTextBase, styles.balanceLabel]}>
              Available Balance
            </Text>
            <View style={styles.balanceAmountRow}>
              <Text style={styles.balanceCurrency}>MNT</Text>
              <Text style={styles.balanceAmount}>120,000,000</Text>
            </View>
            <View style={styles.balanceChangeRow}>
              <View style={styles.balanceChangeIcon}>
                <Ionicons name="arrow-up" size={12} color="#0B0B0B" />
              </View>
              <Text style={styles.balanceChangeText}>MNT 0.00 (0.00%) Today</Text>
            </View>
          </View>
        </View>
      ) : null}

      {tabIndex === 0 ? (
        <>
          <Animated.View
            style={[
              styles.actionRowWrap,
              stickyActionRowStyle,
              showMiniOverlay && styles.actionRowSpacer,
              showMiniOverlay && miniHeaderHeight
                ? { minHeight: miniHeaderSpacer }
                : null,
            ]}
          >
            {!showMiniOverlay ? (
              <>
                {renderActionRow(false)}
                <Text style={[styles.stickySectionTitle, { fontSize: stickyTitleSize }]}>
                  Recent Transactions
                </Text>
                <View style={styles.filterRow}>
                  {[
                    { key: 'all', label: 'All' },
                    { key: 'in', label: 'In' },
                    { key: 'out', label: 'Out' },
                  ].map((item) => {
                    const isActive = transactionFilter === item.key;
                    return (
                      <Pressable
                        key={item.key}
                        onPress={() => setTransactionFilter(item.key as 'all' | 'in' | 'out')}
                        style={[styles.filterPill, isActive && styles.filterPillActive]}
                      >
                        <Text
                          style={[styles.filterText, isActive && styles.filterTextActive]}
                        >
                          {item.label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </>
            ) : null}
          </Animated.View>
          <View style={styles.section}>
            {filteredTransactions.map((txn) => (
              <AppCard
                key={txn.id}
                style={[styles.whiteCard, styles.transactionCardSpacing]}
              >
                <View style={styles.transactionRow}>
                  <View style={styles.transactionIcon}>
                    <Ionicons
                      name={txn.tone === 'warning' ? 'arrow-up-outline' : 'arrow-down-outline'}
                      size={14}
                      color={txn.tone === 'warning' ? '#FF5A5A' : '#D7FB43'}
                    />
                  </View>
                  <View style={styles.transactionInfo}>
                    <Text style={styles.transactionTitle}>{txn.title}</Text>
                    <Text style={styles.transactionMeta}>{txn.time}</Text>
                  </View>
                  <Text
                    style={[
                      styles.transactionAmount,
                      txn.tone === 'warning' && styles.transactionAmountWarning,
                    ]}
                  >
                    {txn.amount}
                  </Text>
                </View>
              </AppCard>
            ))}
            <View style={styles.transactionsSpacer} />
          </View>
        </>
      ) : (
        <View style={styles.section}>
          <Text style={styles.ordersSectionTitle}>Order History</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.orderFilterRow}
          >
            {[
              { key: 'all', label: 'All' },
              { key: 'pending', label: 'Pending' },
              { key: 'executed', label: 'Executed' },
              { key: 'settled', label: 'Settled' },
              { key: 'canceled', label: 'Canceled' },
            ].map((item) => {
              const isActive = orderFilter === item.key;
              return (
                <Pressable
                  key={item.key}
                  onPress={() =>
                    setOrderFilter(item.key as typeof orderFilter)
                  }
                  style={[
                    styles.orderFilterPill,
                    isActive && styles.orderFilterPillActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.orderFilterText,
                      isActive && styles.orderFilterTextActive,
                    ]}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
          {filteredOrders.length ? (
            <View style={styles.ordersList}>
              {filteredOrders.map((order) => {
                const statusTone =
                  order.status === 'Validated'
                    ? '#C36A44'
                    : order.statusKey === 'pending'
                      ? '#F2A34A'
                      : order.statusKey === 'executed'
                        ? '#D7FB43'
                        : order.statusKey === 'settled'
                          ? '#C7C7C7'
                          : '#FF5A5A';
                const statusTextColor = statusTone === '#D7FB43' ? '#0B0B0B' : '#FFFFFF';
                return (
                  <AppCard key={order.id} style={styles.orderCard}>
                    <View style={styles.orderHeader}>
                      <View style={styles.orderHeaderLeft}>
                        <Text style={styles.orderCode}>{order.code}</Text>
                        <View style={styles.orderTag}>
                          <Text style={styles.orderTagText}>{order.shortCode}</Text>
                        </View>
                      </View>
                      <View style={[styles.orderStatusBadge, { backgroundColor: statusTone }]}>
                        <Text style={[styles.orderStatusText, { color: statusTextColor }]}>
                          {order.status}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.orderTitle}>{order.fund}</Text>
                    <View style={styles.orderRow}>
                      <Text style={styles.orderLabel}>Order Type:</Text>
                      <View style={styles.orderTypeBadge}>
                        <Text style={styles.orderTypeBadgeText}>
                          {order.type.toUpperCase()}
                        </Text>
                      </View>
                    </View>
                    <View style={styles.orderDivider} />
                    <View style={styles.orderRow}>
                      <Text style={styles.orderLabel}>Amount:</Text>
                      <Text style={styles.orderValue}>{order.amount}</Text>
                    </View>
                    <View style={styles.orderRow}>
                      <Text style={styles.orderLabel}>Net Amount:</Text>
                      <Text style={styles.orderValue}>{order.netAmount}</Text>
                    </View>
                    <View style={styles.orderRow}>
                      <Text style={styles.orderLabel}>Trade Date:</Text>
                      <Text style={styles.orderValue}>{order.date}</Text>
                    </View>
                  </AppCard>
                );
              })}
            </View>
          ) : (
            <View style={styles.ordersEmptyState}>
              <Ionicons name="eye-outline" size={48} color="rgba(255,255,255,0.5)" />
              <Text style={styles.ordersEmptyTitle}>No orders yet</Text>
              <Text style={styles.ordersEmptySubtitle}>Your orders will appear here</Text>
            </View>
          )}
        </View>
      )}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  walletBg: {
    backgroundColor: '#020202',
  },
  topSection: {
    marginTop: Spacing.md,
    gap: 12,
    borderRadius: Radii.lg,
    overflow: 'hidden',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg + 40,
    height: 248,
    backgroundColor: '#0B0B0B',
    justifyContent: 'flex-start',
  },
  section: {
    marginTop: 8,
    gap: 0,
  },
  ordersContent: {
    paddingBottom: 140,
  },
  createOrderButton: {
    backgroundColor: '#C7C7C7',
    marginTop: 0,
    marginBottom: 0,
  },
  createOrderButtonText: {
    color: '#0B0B0B',
  },
  ordersSectionTitle: {
    fontSize: 20,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
    marginBottom: 16,
  },
  orderFilterRow: {
    gap: 8,
    paddingBottom: 10,
    paddingTop: 2,
  },
  orderFilterPill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: '#0B0B0B',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  orderFilterPillActive: {
    backgroundColor: '#C7C7C7',
    borderColor: 'transparent',
  },
  orderFilterText: {
    fontSize: 12,
    color: '#8C8C8C',
    fontFamily: Fonts.bodyLight,
  },
  orderFilterTextActive: {
    color: '#0B0B0B',
    fontFamily: Fonts.bodySemi,
  },
  ordersList: {
    marginTop: 12,
    gap: 3,
  },
  orderCard: {
    backgroundColor: '#0B0B0B',
    borderWidth: 0,
    padding: 14,
  },
  orderHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  orderStatusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  orderStatusText: {
    fontSize: 11,
    fontFamily: Fonts.bodySemi,
    color: '#0B0B0B',
  },
  orderTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    backgroundColor: '#1A1A1A',
  },
  orderTagText: {
    fontSize: 10,
    fontFamily: Fonts.bodySemi,
    color: 'rgba(255,255,255,0.7)',
  },
  orderTypeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    backgroundColor: '#2A2A2A',
  },
  orderTypeBadgeText: {
    fontSize: 10,
    fontFamily: Fonts.bodySemi,
    color: '#B0B7C6',
  },
  orderDivider: {
    marginTop: 8,
    marginBottom: 6,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginHorizontal: -14,
  },
  ordersEmptyState: {
    marginTop: 64,
    alignItems: 'center',
    gap: 12,
  },
  ordersEmptyTitle: {
    fontSize: 18,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  ordersEmptySubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
  },
  ordersFooterLayer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 20,
    elevation: 20,
  },
  ordersFooter: {
    width: '100%',
    minHeight: 170,
    paddingTop: 0,
    paddingBottom: 24,
    paddingHorizontal: Spacing.lg,
  },
  ordersFooterContent: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingTop: 0,
    paddingBottom: 0,
  },
  balanceContent: {
    paddingHorizontal: 0,
    paddingTop: 60,
    paddingBottom: 0,
  },
  whiteCard: {
    backgroundColor: '#0B0B0B',
    borderWidth: 0,
    padding: 12,
    shadowColor: 'transparent',
    shadowOpacity: 0,
    shadowRadius: 0,
    shadowOffset: { width: 0, height: 0 },
    elevation: 0,
  },
  balanceLabel: {
    fontSize: 14,
    fontFamily: Fonts.bodyThin,
  },
  walletTextBase: {
    color: '#FFFFFF',
    fontFamily: Fonts.body,
  },
  walletSubtitle: {
    color: '#FFFFFF',
  },
  walletHeader: {
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  walletHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  walletLogo: {
    height: 40,
    width: 40,
    borderRadius: 12,
    backgroundColor: 'transparent',
    opacity: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  walletHeaderTitle: {
    fontSize: 24,
    fontFamily: Fonts.bodySemi,
  },
  walletHeaderSubtitle: {
    fontSize: 12,
    marginTop: 4,
  },
  walletHeaderTextWrap: {
    marginTop: 24,
  },
  backgroundLayer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 100,
    elevation: 100,
  },
  fixedLogoWrap: {
    position: 'absolute',
    top: 0,
    left: Spacing.lg,
    right: Spacing.lg,
    height: 56,
    justifyContent: 'center',
    zIndex: 130,
    elevation: 130,
  },
  fixedLogoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
  },
  fixedMenuButton: {
    height: 40,
    width: 40,
    borderRadius: 12,
    backgroundColor: 'transparent',
    opacity: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIconWrap: {
    height: 40,
    width: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  walletTopSpacer: {
    height: 56,
  },
  headerGlass: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 56,
    zIndex: 110,
    elevation: 110,
  },
  headerGlassTint: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(2,2,2,0.95)',
  },
  balanceValue: {
    marginTop: 5,
    marginBottom: 15,
  },
  balanceAmountRow: {
    marginTop: 5,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  balanceAmount: {
    fontSize: 24,
    color: Colors.ink,
    fontFamily: Fonts.body,
  },
  balanceCurrency: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
    fontFamily: Fonts.bodyLight,
    marginTop: 4,
  },
  balanceChangeRow: {
    marginTop: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  balanceChangeIcon: {
    height: 14,
    width: 14,
    borderRadius: 7,
    backgroundColor: '#D7FB43',
    alignItems: 'center',
    justifyContent: 'center',
  },
  balanceChangeText: {
    fontSize: 10,
    color: '#D7FB43',
    fontFamily: Fonts.bodyLight,
  },
  balanceMetaRow: {
    marginTop: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  balanceMetaLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    fontFamily: Fonts.bodyLight,
  },
  balanceMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  balanceMetaValue: {
    fontSize: 12,
    color: Colors.success,
    fontFamily: Fonts.bodyLight,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 3,
  },
  actionRowOverlay: {
    marginTop: 20,
    marginBottom: 12,
    width: '100%',
    alignSelf: 'stretch',
  },
  actionTile: {
    flex: 1,
    backgroundColor: '#0B0B0B',
    borderRadius: Radii.md,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  actionContentLarge: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    gap: 3,
  },
  actionContentCompact: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 3,
  },
  actionTileHighlight: {
    backgroundColor: '#C7C7C7',
  },
  actionLabel: {
    fontSize: 14,
    lineHeight: 18,
    color: Colors.ink,
    fontFamily: Fonts.bodyLight,
  },
  actionLabelCompact: {
    fontSize: 12,
    lineHeight: 14,
  },
  actionLabelMuted: {
    color: '#8C8C8C',
  },
  actionLabelStacked: {
    marginTop: 0,
  },
  actionLabelHighlight: {
    color: '#0B0B0B',
  },
  actionLabelBold: {
    fontFamily: Fonts.bodySemi,
  },
  actionRowWrap: {
    backgroundColor: '#020202',
    marginHorizontal: -Spacing.lg,
    paddingHorizontal: Spacing.lg,
    paddingTop: 6,
    paddingBottom: 6,
    zIndex: 40,
    elevation: 12,
    position: 'relative',
  },
  actionRowSpacer: {
    paddingTop: 0,
    paddingBottom: 0,
  },
  miniHeaderOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingTop: 12,
    paddingBottom: 10,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#020202',
    zIndex: 120,
    elevation: 120,
    shadowColor: '#000000',
    shadowOpacity: 0.85,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 16 },
  },
  miniHeaderHidden: {
    opacity: 0,
  },
  stickyMiniAmount: {
    fontSize: 14,
    color: '#FFFFFF',
    fontFamily: Fonts.bodyLight,
  },
  stickyMiniLabel: {
    marginTop: 2,
    fontSize: 11,
    color: 'rgba(255,255,255,0.6)',
    fontFamily: Fonts.bodyThin,
  },
  filterRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 12,
  },
  filterRowOverlay: {
    alignSelf: 'stretch',
    justifyContent: 'flex-start',
  },
  filterPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#0B0B0B',
  },
  filterPillActive: {
    backgroundColor: '#C7C7C7',
  },
  filterText: {
    fontSize: 11,
    color: '#8C8C8C',
    fontFamily: Fonts.bodyLight,
  },
  filterTextActive: {
    color: '#0B0B0B',
    fontFamily: Fonts.bodySemi,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: Fonts.display,
    color: '#FFFFFF',
    marginBottom: 16,
  },
  transactionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  transactionCardSpacing: {
    marginBottom: 3,
  },
  transactionsSpacer: {
    height: 220,
  },
  stickySectionTitle: {
    marginTop: 6,
    marginBottom: 8,
    fontSize: 16,
    fontFamily: Fonts.display,
    color: '#FFFFFF',
  },
  stickySectionTitleOverlay: {
    alignSelf: 'stretch',
    textAlign: 'left',
  },
  stickySectionTitleCompact: {
    fontSize: 13,
    marginTop: 32,
    marginBottom: 10,
  },
  transactionIcon: {
    height: 28,
    width: 28,
    borderRadius: Radii.pill,
    backgroundColor: '#1A1A1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  transactionInfo: {
    flex: 1,
  },
  transactionTitle: {
    fontFamily: Fonts.bodyLight,
    color: '#FFFFFF',
  },
  transactionMeta: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.6)',
  },
  transactionAmount: {
    fontFamily: Fonts.bodyLight,
    color: '#FFFFFF',
    marginRight: 14,
  },
  transactionAmountWarning: {
    color: '#FFFFFF',
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderCode: {
    fontSize: 11,
    color: Colors.muted,
  },
  orderTitle: {
    marginTop: 15,
    fontSize: 15,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
  orderRow: {
    marginTop: Spacing.xs,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  orderLabel: {
    fontSize: 11,
    color: Colors.muted,
  },
  orderValue: {
    fontSize: 12,
    fontFamily: Fonts.bodySemi,
    color: Colors.ink,
  },
});
