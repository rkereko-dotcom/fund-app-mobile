import { Tabs } from 'expo-router';
import React from 'react';

import { TabIcon } from '@/components/ui/tab-icon';
import { Colors, Fonts } from '@/constants/theme';

export default function TabLayout() {
  return (
    <Tabs
      initialRouteName="portfolio"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.ink,
        tabBarInactiveTintColor: Colors.muted,
        tabBarLabelStyle: { fontFamily: Fonts.bodyMedium, fontSize: 10 },
        tabBarShowLabel: false,
        tabBarStyle: { display: 'none' },
        sceneContainerStyle: { backgroundColor: Colors.paper },
      }}
      tabBar={() => null}
    >
      <Tabs.Screen
        name="portfolio"
        options={{
          title: 'Portfolio',
          tabBarIcon: ({ focused, color }) => (
            <TabIcon variant="portfolio" focused={focused} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="wallet"
        options={{
          title: 'Wallet',
          tabBarIcon: ({ focused, color }) => (
            <TabIcon variant="wallet" focused={focused} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="news"
        options={{
          title: 'News',
          tabBarIcon: ({ focused, color }) => (
            <TabIcon variant="news" focused={focused} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          href: null,
          tabBarIcon: ({ focused, color }) => (
            <TabIcon variant="profile" focused={focused} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
