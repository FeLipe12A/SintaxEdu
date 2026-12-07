import { colors } from '@/constants/colors';
import { definirAoSessaoExpirada } from '@/services/api';
import { router, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function RootLayout() {
  useEffect(() => {
    definirAoSessaoExpirada(() => router.replace('/login'));
    return () => definirAoSessaoExpirada(null);
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
          animation: 'fade_from_bottom',
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="cadastro" options={{ headerShown: false }} />
        <Stack.Screen name="solucao" options={{ headerShown: false }} />
        <Stack.Screen name="sobre" options={{ headerShown: false }} />
        <Stack.Screen name="topico/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="historico-resolucoes" options={{ headerShown: false }} />
        <Stack.Screen name="historico-sintese" options={{ headerShown: false }} />
        <Stack.Screen name="sintese/[id]" options={{ headerShown: false }} />
      </Stack>
    </SafeAreaProvider>
  );
}
