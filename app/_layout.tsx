import { Stack } from 'expo-router';
import 'react-native-reanimated';

import { SettingsProvider } from '@/hooks/useSettings';

export default function RootLayout() {
  return (
    <SettingsProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="settings" options={{ headerShown: false }} />
      </Stack>
    </SettingsProvider>
  );
}
