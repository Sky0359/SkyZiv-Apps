import { useEffect, useState } from 'react';
import {
  Stack,
  ThemeProvider,
  DefaultTheme,
  useRouter,
  useSegments,
} from 'expo-router';
import { Platform, ActivityIndicator, View,StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { configureApi, SkyZivThemeProvider, colors } from '@skyziv/shared';
import { tokenStorage } from '../utils/tokenStorage';
import { sessionEvents } from '../utils/sessionEvents';

const apiUrl = process.env.EXPO_PUBLIC_API_URL?.trim();

configureApi({
  baseUrl: apiUrl ?? '',
  clientApplication: 'PLAYER',
  clientVersion: '1.0.0',
  clientPlatform:
    Platform.OS === 'ios'
      ? 'iOS'
      : Platform.OS === 'web'
        ? 'Web'
        : 'Android',
  getAccessToken: tokenStorage.getToken,
  onUnauthorized: async () => {
    await tokenStorage.removeTokens();
    sessionEvents.notifyChanged();
  },
  timeoutMs: 15_000,
});

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [sessionRevision, setSessionRevision] = useState(0);

  useEffect(() => {
    return sessionEvents.subscribe(() => {
      setSessionRevision((value) => value + 1);
    });
  }, []);

  useEffect(() => {
    let active = true;

    const protectRoutes = async () => {
      setIsCheckingSession(true);

      try {
        const accessToken = await tokenStorage.getToken();
        if (!active) return;

        const routeSegments = segments as readonly string[];
        const group = routeSegments[0];
        const screen = routeSegments[1];
        const isAuthRoute = group === '(auth)';
        const isAllowedAnonymousAuthRoute =
          isAuthRoute && (screen === 'login' || screen === 'otp');
        const isProfileCompletion = isAuthRoute && screen === 'profile';

        if (!accessToken && !isAllowedAnonymousAuthRoute) {
          router.replace('/(auth)/login');
        } else if (
          accessToken &&
          ((isAuthRoute && !isProfileCompletion) || group === undefined )
        ) {
          router.replace('/(main)');
        }
      } catch (error) {
        console.error('Unable to restore authentication session:', error);
        if (active) {
          await tokenStorage.removeTokens();
          router.replace('/(auth)/login');
        }
      } finally {
        if (active) setIsCheckingSession(false);
      }
    };

    void protectRoutes();

    return () => {
      active = false;
    };
  }, [segments, router, sessionRevision]);

  
return (
  <SafeAreaProvider>
    <SkyZivThemeProvider mode="light">
      <ThemeProvider value={DefaultTheme}>
        <View style={styles.container}>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(main)" />
            <Stack.Screen name="venue/[id]" />
          </Stack>

          {isCheckingSession && (
            <View style={styles.loadingOverlay}>
              <ActivityIndicator color={colors.primary} size="large" />
            </View>
          )}
        </View>
      </ThemeProvider>
    </SkyZivThemeProvider>
  </SafeAreaProvider>
);

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingOverlay: {
    ...StyleSheet.absoluteFill,
    zIndex: 1000,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
});
