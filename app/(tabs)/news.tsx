import React, { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppCard, AppScreen, SegmentedControl } from '@/components/ui';
import { Colors, Fonts, Radii, Spacing } from '@/constants/theme';

const newsItems = [
  {
    title: 'Tech Stocks Rally on Strong Q4 Earnings',
    summary:
      'Major technology companies reported better-than-expected earnings, driving a rally in tech stocks across the board.',
    source: 'Financial Times',
    time: '2 hours ago',
    tag: 'Market News',
  },
  {
    title: 'Federal Reserve Keeps Interest Rates Steady',
    summary:
      'The Fed maintains current interest rate levels, signaling confidence in economic stability and moderate inflation.',
    source: 'Wall Street Journal',
    time: '4 hours ago',
    tag: 'Economic Policy',
  },
  {
    title: 'Apple Announces New Product Line',
    summary:
      'Apple unveils latest innovations in consumer electronics, with pre-orders starting next week.',
    source: 'Bloomberg',
    time: '6 hours ago',
    tag: 'Company News',
  },
  {
    title: 'Oil Prices Surge Amid Supply Concerns',
    summary:
      'Crude oil prices jumped 5% on concerns about supply chain disruptions in major producing regions.',
    source: 'Reuters',
    time: '8 hours ago',
    tag: 'Commodities',
  },
  {
    title: 'Electric Vehicle Sales Hit Record High',
    summary:
      'EV manufacturers report record sales numbers as consumer demand for sustainable transportation continues to grow.',
    source: 'CNBC',
    time: '10 hours ago',
    tag: 'Industry Trends',
  },
  {
    title: 'Cryptocurrency Market Shows Signs of Recovery',
    summary:
      'Major cryptocurrencies see upward momentum as institutional investors return to the market.',
    source: 'CoinDesk',
    time: '12 hours ago',
    tag: 'Crypto',
  },
];

const notifications = [
  {
    id: 'notif-1',
    title: 'Орлого баталгаажлаа',
    body: 'Таны дансанд 10,000,000 MNT орлого орлоо. Гүйлгээний дугаар: TXN-2026012...',
    time: '1d ago',
    type: 'deposit',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'KYC Document Approved',
    body: 'Your National ID (Front) has been approved.',
    time: '1d ago',
    type: 'kyc',
    unread: true,
  },
  {
    id: 'notif-3',
    title: 'KYC Document Approved',
    body: 'Your National ID (Back) has been approved.',
    time: '1d ago',
    type: 'kyc',
    unread: false,
  },
  {
    id: 'notif-4',
    title: 'KYC Document Approved',
    body: 'Your Selfie Photo has been approved.',
    time: '1d ago',
    type: 'kyc',
    unread: true,
  },
  {
    id: 'notif-5',
    title: 'Dividend Credited',
    body: 'Your account received MNT 1,250,000 in dividends from Автамата Хамтын Нэгдэл Сан.',
    time: '2d ago',
    type: 'deposit',
    unread: true,
  },
  {
    id: 'notif-6',
    title: 'Withdrawal Processed',
    body: 'Your withdrawal of MNT 2,400,000 has been completed successfully.',
    time: '3d ago',
    type: 'deposit',
    unread: true,
  },
  {
    id: 'notif-7',
    title: 'KYC Document Approved',
    body: 'Your proof of address has been approved.',
    time: '4d ago',
    type: 'kyc',
    unread: false,
  },
  {
    id: 'notif-8',
    title: 'Security Update',
    body: 'Your password was updated. If this wasn’t you, contact support immediately.',
    time: '5d ago',
    type: 'kyc',
    unread: false,
  },
];

export default function NewsScreen() {
  const [activeTab, setActiveTab] = useState(0);
  const unreadCount = notifications.filter((item) => item.unread).length;

  return (
    <AppScreen
      showGlow={false}
      style={styles.screen}
      stickyHeaderIndices={[0]}
    >
      <View style={styles.stickyHeader}>
        <Text style={styles.pageTitle}>
          {activeTab === 0 ? 'Market News' : 'Notifications'}
        </Text>
        <Text style={styles.pageSubtitle}>
          {activeTab === 0 ? 'Latest Updates' : 'Recent alerts for your account'}
        </Text>
        <View style={styles.segmentWrap}>
          <SegmentedControl
            options={['Market News', 'Notifications']}
            activeIndex={activeTab}
            onChange={setActiveTab}
          />
        </View>
        {activeTab === 1 ? (
          <View style={styles.notificationsSummary}>
            <Text style={styles.unreadText}>{unreadCount} unread notifications</Text>
            <Pressable style={styles.notificationsActionButton}>
              <Text style={styles.notificationsActionText}>Mark all read</Text>
            </Pressable>
          </View>
        ) : null}
      </View>
      {activeTab === 0 ? (
        <View style={styles.list}>
          {newsItems.map((item) => (
            <AppCard key={item.title} style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>{item.tag}</Text>
                </View>
                <View style={styles.timePill}>
                  <Text style={styles.timeText}>{item.time}</Text>
                </View>
              </View>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.summary}>{item.summary}</Text>
              <View style={styles.sourceRow}>
                <View style={styles.sourceDot} />
                <Text style={styles.source}>{item.source}</Text>
              </View>
            </AppCard>
          ))}
        </View>
      ) : (
        <View style={styles.notificationsList}>
          {notifications.map((item) => (
            <AppCard
              key={item.id}
              style={[
                styles.card,
                styles.notificationCard,
              ]}
            >
              <View style={styles.cardHeader}>
                <View
                  style={[
                    styles.notificationTag,
                    item.type === 'kyc' && !item.unread && styles.notificationTagKyc,
                  ]}
                >
                  <Text
                    style={[
                      styles.notificationTagText,
                      item.type === 'kyc' && !item.unread && styles.notificationTagTextKyc,
                    ]}
                  >
                    {item.type === 'deposit' ? 'Deposit' : 'KYC'}
                  </Text>
                </View>
                <View style={styles.cardHeaderRight}>
                  {item.unread ? <View style={styles.unreadDot} /> : null}
                  <View style={styles.timePill}>
                    <Text style={styles.timeText}>{item.time}</Text>
                  </View>
                </View>
              </View>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.summary}>{item.body}</Text>
            </AppCard>
          ))}
        </View>
      )}
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#020202',
  },
  stickyHeader: {
    backgroundColor: '#020202',
    paddingBottom: Spacing.sm,
    zIndex: 10,
    ...Platform.select({
      web: {
        position: 'sticky',
        top: 0,
      },
    }),
  },
  pageTitle: {
    fontSize: 32,
    fontFamily: Fonts.display,
    color: '#FFFFFF',
    marginTop: Spacing.lg,
  },
  pageSubtitle: {
    marginTop: 6,
    fontSize: 12,
    fontFamily: Fonts.bodyLight,
    color: 'rgba(255,255,255,0.6)',
  },
  segmentWrap: {
    marginTop: Spacing.md,
  },
  list: {
    gap: 3,
    marginTop: Spacing.lg,
  },
  card: {
    backgroundColor: '#0B0B0B',
    borderWidth: 0,
    borderColor: 'transparent',
    paddingVertical: 15,
    paddingHorizontal: 15,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  tag: {
    backgroundColor: '#1A1A1A',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
  },
  tagText: {
    fontSize: 10,
    fontFamily: Fonts.bodySemi,
    color: '#FFFFFF',
  },
  timePill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    backgroundColor: '#1A1A1A',
    zIndex: 1,
  },
  timeText: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.6)',
  },
  title: {
    marginTop: Spacing.md,
    fontSize: 16,
    fontFamily: Fonts.bodySemi,
    color: '#FFFFFF',
  },
  summary: {
    marginTop: Spacing.sm,
    fontSize: 13,
    color: 'rgba(255,255,255,0.65)',
    lineHeight: 18,
  },
  sourceRow: {
    marginTop: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sourceDot: {
    height: 6,
    width: 6,
    borderRadius: 3,
    backgroundColor: '#D7FB43',
  },
  source: {
    fontSize: 12,
    color: '#D7FB43',
    fontFamily: Fonts.bodySemi,
  },
  notificationsSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    borderRadius: Radii.lg,
    paddingVertical: 10,
    paddingLeft: 18,
    paddingRight: 10,
    marginTop: Spacing.md,
    marginBottom: 3,
  },
  notificationsActionButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: '#C7C7C7',
    borderWidth: 0,
  },
  notificationsActionText: {
    fontSize: 11,
    color: '#0B0B0B',
    fontFamily: Fonts.bodySemi,
  },
  unreadText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
    fontFamily: Fonts.body,
  },
  notificationsList: {
    gap: 3,
  },
  notificationCard: {
    position: 'relative',
  },
  notificationTag: {
    backgroundColor: '#101010',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.pill,
    borderWidth: 1,
    borderColor: 'rgba(215,251,67,0.35)',
  },
  notificationTagKyc: {
    borderColor: 'rgba(255,255,255,0.15)',
  },
  notificationTagText: {
    fontSize: 10,
    fontFamily: Fonts.bodySemi,
    color: Colors.success,
  },
  notificationTagTextKyc: {
    color: 'rgba(255,255,255,0.6)',
  },
  cardHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  unreadDot: {
    height: 6,
    width: 6,
    borderRadius: 3,
    backgroundColor: Colors.success,
  },
});
