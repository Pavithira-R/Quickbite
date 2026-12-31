import React from 'react';
import { Stack } from 'expo-router';
import { SessionProvider } from '../../context/SessionProvider';
import { Colors } from '../../theme/colors';

// Keeps the menu underneath when a page such as a dish is opened directly from its address
export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function AppLayout() {
  return (
    <SessionProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="item/[id]" />
        <Stack.Screen name="checkout" />
        <Stack.Screen name="order/[id]" />
      </Stack>
    </SessionProvider>
  );
}
