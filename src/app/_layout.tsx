import React from 'react';
import { Platform, StatusBar, StyleSheet, View } from 'react-native';
import { Stack } from 'expo-router';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Toast } from '../components/Toast';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { ToastProvider } from '../context/ToastContext';
import { Colors } from '../theme/colors';

// Signing in or out changes which screens exist, so the router moves to the right one by itself
const RootStack: React.FC = () => {
  const { user } = useAuth();

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: styles.screen }}>
      <Stack.Protected guard={!user}>
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
      </Stack.Protected>
      <Stack.Protected guard={!!user}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
    </Stack>
  );
};

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ToastProvider>
        <AuthProvider>
          <SafeAreaView style={styles.root}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.appColumn}>
              <Toast />
              <RootStack />
            </View>
          </SafeAreaView>
        </AuthProvider>
      </ToastProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Platform.OS === 'web' ? Colors.border : Colors.background,
  },
  // On wide web screens keep the mobile layout in a centered column
  appColumn: {
    flex: 1,
    width: '100%',
    maxWidth: Platform.OS === 'web' ? 480 : undefined,
    alignSelf: 'center',
  },
  screen: {
    backgroundColor: Colors.background,
  },
});
