import { Slot } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useEffect } from 'react';
import { useAuthStore } from '@/hooks/useAuthStore';
import { AlertProvider } from '@/utils/alerts/AlertContext';

export default function RootLayout() {
  const initialize = useAuthStore((state) => state.initialize);

  useEffect(() => {
    (async () => {
      await initialize();
    })();
  }, [initialize]);

  return (
    <SafeAreaProvider>
      <AlertProvider>
        <Slot />
      </AlertProvider>
    </SafeAreaProvider>
  );
}