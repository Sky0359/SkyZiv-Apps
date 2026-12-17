import { configureApi, SkyZivThemeProvider } from '@skyziv/shared';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { Platform, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { tokenStorage } from '@/utils/tokenStorage';
import AppTabs from '@/components/app-tabs';

void SplashScreen.preventAutoHideAsync();

configureApi({
  baseUrl: process.env.EXPO_PUBLIC_API_URL?.trim() ?? '',
  clientApplication: 'OWNER',
  clientVersion: '1.0.0',
  clientPlatform:
    Platform.OS === 'ios'
      ? 'iOS'
      : Platform.OS === 'web'
        ? 'Web'
        : 'Android',
  getAccessToken: tokenStorage.getToken,
  onUnauthorized: tokenStorage.removeTokens,
  timeoutMs: 15_000,
});

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <SafeAreaProvider>
      <SkyZivThemeProvider mode={isDark ? 'dark' : 'light'}>
        <ThemeProvider value={isDark ? DarkTheme : DefaultTheme}>
          <AnimatedSplashOverlay />
          <AppTabs />
        </ThemeProvider>
      </SkyZivThemeProvider>
    </SafeAreaProvider>
  );
}
