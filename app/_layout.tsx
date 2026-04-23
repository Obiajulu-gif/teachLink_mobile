import { useEffect } from 'react';
import { LogBox } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import '../global.css';
import { ErrorBoundary } from '../src/components/common/ErrorBoundary';
import socketService from '../src/services/socket';
import { useAppStore } from '../src/store';

if (__DEV__) {
  LogBox.ignoreLogs([
    'Non-serializable values were found in the navigation state',
  ]);
}

export default function RootLayout() {
  const theme = useAppStore((state) => state.theme);

  useEffect(() => {
    socketService.connect();

    return () => {
      socketService.disconnect();
    };
  }, []);

  return (
    <ErrorBoundary>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <Stack>
        <Stack.Screen name="index" options={{ title: 'TeachLink' }} />
        <Stack.Screen name="profile" options={{ title: 'Profile' }} />
        <Stack.Screen name="settings" options={{ title: 'Settings' }} />
        <Stack.Screen
          name="course-viewer"
          options={{ title: 'Course', headerShown: false }}
        />
      </Stack>
    </ErrorBoundary>
  );
}
