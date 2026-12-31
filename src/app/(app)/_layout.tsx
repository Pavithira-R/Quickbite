import React from 'react';
import { Redirect, Stack } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import { SessionProvider } from '../../context/SessionProvider';
import { Colors } from '../../theme/colors';

// Keeps the menu underneath when a page such as a dish is opened directly from its address
export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function AppLayout() {
  const { user } = useAuth();

  // Everything in this folder needs a signed-in user or guest
  if (!user) return <Redirect href="/" />;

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
