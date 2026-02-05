import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePathname, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SvgXml } from 'react-native-svg';

import { Colors, Spacing } from '@/constants/theme';
import { TabIcon } from '@/components/ui/tab-icon';

const HEADER_HEIGHT = 56;
const FOOTER_HEIGHT = 170;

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


type TabKey = 'portfolio' | 'wallet' | 'news';

const TABS: { key: TabKey; href: string }[] = [
  { key: 'portfolio', href: '/portfolio' },
  { key: 'wallet', href: '/wallet' },
  { key: 'news', href: '/news' },
];

const getActiveTab = (pathname: string | null): TabKey | null => {
  if (!pathname) return null;
  const route = pathname.toLowerCase();
  if (
    route.startsWith('/wallet') ||
    route.startsWith('/deposit') ||
    route.startsWith('/create-order') ||
    route.includes('order')
  ) {
    return 'wallet';
  }
  if (route.startsWith('/news') || route.startsWith('/notification')) {
    return 'news';
  }
  if (route.startsWith('/portfolio') || route.startsWith('/fund')) {
    return 'portfolio';
  }
  return null;
};

export function AppChrome() {
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const activeTab = getActiveTab(pathname);
  const isAuthRoute =
    pathname?.startsWith('/(auth)') ||
    pathname?.startsWith('/phone') ||
    pathname?.startsWith('/signin') ||
    pathname?.startsWith('/forgot') ||
    pathname?.startsWith('/otp') ||
    pathname?.startsWith('/security') ||
    pathname?.startsWith('/personal') ||
    pathname?.startsWith('/complete') ||
    pathname?.startsWith('/device');
  const isKycRoute =
    pathname?.startsWith('/(kyc)') ||
    pathname?.startsWith('/kyc') ||
    pathname?.startsWith('/upload') ||
    pathname?.startsWith('/status');
  const hideHeader =
    pathname?.startsWith('/portfolio') ||
    pathname?.startsWith('/wallet') ||
    pathname?.startsWith('/welcome') ||
    pathname === '/' ||
    isAuthRoute ||
    isKycRoute;
  const hideFooter =
    pathname?.startsWith('/welcome') ||
    pathname === '/' ||
    isAuthRoute ||
    isKycRoute;

  return (
    <View pointerEvents="box-none" style={styles.chrome}>
      {!hideHeader ? (
        <View
          pointerEvents="box-none"
          style={[
            styles.header,
            { paddingTop: insets.top, height: HEADER_HEIGHT + insets.top },
          ]}
        >
          <BlurView intensity={35} tint="dark" style={StyleSheet.absoluteFillObject} />
          <View style={styles.headerTint} />
          <View style={styles.headerRow}>
          <Pressable style={styles.logoWrap} onPress={() => router.push('/')}>
            <SvgXml xml={walletLogoXml} width={30} height={26} />
          </Pressable>
            <Pressable style={styles.profileButton} onPress={() => router.push('/profile')}>
              <Ionicons name="person-outline" size={22} color={Colors.ink} />
            </Pressable>
          </View>
        </View>
      ) : null}

      {!hideFooter ? (
        <View
          pointerEvents="box-none"
          style={[
            styles.footer,
            { paddingBottom: Math.max(insets.bottom, 8) },
          ]}
        >
          <LinearGradient
            colors={[
              'rgba(0,0,0,1)',
              'rgba(0,0,0,1)',
              'rgba(0,0,0,1)',
              'rgba(0,0,0,0.9)',
              'rgba(0,0,0,0.3)',
              'rgba(0,0,0,0)',
            ]}
            locations={[0, 0.12, 0.28, 0.5, 0.78, 1]}
            start={{ x: 0.5, y: 1 }}
            end={{ x: 0.5, y: 0 }}
            style={StyleSheet.absoluteFillObject}
          />
          <View style={styles.footerRow} pointerEvents="auto">
            {TABS.map((tab) => {
              const isFocused = activeTab === tab.key;
              const color = isFocused ? Colors.ink : Colors.muted;
              return (
                <Pressable
                  key={tab.key}
                  onPress={() => router.push(tab.href)}
                  style={styles.footerItem}
                >
                  <TabIcon variant={tab.key} focused={isFocused} color={color} />
                </Pressable>
              );
            })}
          </View>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  chrome: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1000,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },
  headerTint: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(2,2,2,0.95)',
  },
  headerRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
  },
  logoWrap: {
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
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: FOOTER_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 50,
    marginTop: 50,
  },
  footerItem: {
    width: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
