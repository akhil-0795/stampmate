import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PreviewProvider, usePreview } from '../lib/preview.tsx';
import { useColors } from '../lib/theme.ts';

function RootStack() {
  const c = useColors();
  const { role } = usePreview();
  return (
    <Stack screenOptions={{
      headerStyle: { backgroundColor: c.card }, headerTintColor: c.text,
      contentStyle: { backgroundColor: c.background },
    }}>
      <Stack.Protected guard={role === null}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="auth" options={{ title: '' }} />
      </Stack.Protected>
      <Stack.Protected guard={role === 'customer'}>
        <Stack.Screen name="customer" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={role === 'owner'}>
        <Stack.Screen name="owner" options={{ headerShown: false }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <PreviewProvider>
      <RootStack />
      <StatusBar style="auto" />
    </PreviewProvider>
  );
}
