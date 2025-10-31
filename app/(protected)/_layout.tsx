import { Redirect, Stack } from 'expo-router';
import { useAuthStore } from '@/hooks/useAuthStore';
import { View, ActivityIndicator, Text } from 'react-native';

export default function ProtectedLayout() {
  const isInitialized = useAuthStore((state) => state.isInitialized);
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);

  if (!isInitialized) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#0D47A1" />
        <Text>Đang tải...</Text>
      </View>
    );
  }

  if (!isLoggedIn) {
    return <Redirect href="/login" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}