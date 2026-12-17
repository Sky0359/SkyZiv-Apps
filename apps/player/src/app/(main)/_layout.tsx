
import React from 'react';
import { Tabs } from 'expo-router';
import { Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  Home,
  Compass,
  CalendarCheck,
  History,
  UserRound,
} from 'lucide-react-native';

import AppHeader from '@/components/AppHeader';
import { colors, SafeAreaScreen } from '@skyziv/shared';

const isWeb = Platform.OS === 'web';

export default function MainLayout() {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaScreen
      style={styles.container}
      edges={['top', 'left', 'right']}
    >
      <AppHeader />

      <View style={styles.tabsContainer}>
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: colors.textMuted,

            tabBarStyle: {
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,

              height: isWeb ? 'auto' : 68 + insets.bottom,
              paddingTop: 10,
              paddingBottom: isWeb ? 8 : Math.max(insets.bottom, 8),

              backgroundColor: colors.background,
              borderTopWidth: 1,
              borderTopColor: colors.border,

              elevation: 12,
              shadowColor: colors.text,
              shadowOffset: { width: 0, height: -2 },
              shadowOpacity: 0.06,
              shadowRadius: 6,

              zIndex: 10,
            },

            tabBarLabelStyle: {
              fontSize: 10,
              fontWeight: '600',
              marginTop: 3,
            },

            tabBarItemStyle: {
              paddingVertical: 2,
            },

            tabBarIconStyle: {
              marginTop: 0,
            },
          }}
        >
          <Tabs.Screen
            name="index"
            options={{
              title: 'Home',
              tabBarIcon: ({ color, size, focused }) => (
                <Home
                  color={color}
                  size={size ?? 21}
                  strokeWidth={focused ? 2.5 : 1.8}
                  fill={focused ? (color as string) : 'none'}
                />
              ),
            }}
          />

          <Tabs.Screen
            name="explore"
            options={{
              title: 'Explore',
              tabBarIcon: ({ color, size, focused }) => (
                <Compass
                  color={color}
                  size={size ?? 21}
                  strokeWidth={focused ? 2.5 : 1.8}
                />
              ),
            }}
          />

          <Tabs.Screen
            name="bookings"
            options={{
              title: 'Bookings',
              tabBarIcon: ({ color, size, focused }) => (
                <CalendarCheck
                  color={color}
                  size={size ?? 21}
                  strokeWidth={focused ? 2.5 : 1.8}
                />
              ),
            }}
          />

          <Tabs.Screen
            name="history"
            options={{
              title: 'History',
              tabBarIcon: ({ color, size, focused }) => (
                <History
                  color={color}
                  size={size ?? 21}
                  strokeWidth={focused ? 2.5 : 1.8}
                  fill={focused ? (color as string) : 'none'} 
                />
              ),
            }}
          />

          <Tabs.Screen
            name="profile"
            options={{
              title: 'Profile',
              tabBarIcon: ({ color, size, focused }) => (
                <UserRound
                  color={color}
                  size={size ?? 21}
                  strokeWidth={focused ? 2.5 : 1.8}
                  fill={focused ? (color as string) : 'none'}
                />
              ),
            }}
          />
        </Tabs>
      </View>
    </SafeAreaScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  tabsContainer: {
    flex: 1,
  },
});
