import React from 'react';
import { Tabs } from 'expo-router/js-tabs';
import { BottomNavigation } from '../../../components/BottomNavigation';
import { Colors } from '../../../theme/colors';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={() => <BottomNavigation />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: Colors.background } }}
    >
      <Tabs.Screen name="menu" />
      <Tabs.Screen name="cart" />
      <Tabs.Screen name="orders" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}
