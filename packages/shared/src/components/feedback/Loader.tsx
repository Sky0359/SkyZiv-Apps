
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { spacing, typography, useSkyZivTheme } from '../../theme';

export interface LoaderProps {
  message?: string;
  fullScreen?: boolean;
}

export function Loader({
  message = 'Loading...',
  fullScreen = false,
}: LoaderProps) {
  const { colors } = useSkyZivTheme();
  return (
    <View
      style={[
        styles.container,
        fullScreen && { flex: 1, backgroundColor: colors.background },
      ]}
      accessibilityRole="progressbar"
      accessibilityLabel={message}
    >
      <ActivityIndicator size="large" color={colors.primary} />

      {message ? (
        <Text style={[styles.message, { color: colors.textSecondary }]}>{message}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    gap: spacing.md,
  },
  message: {
    ...typography.bodySmall,
  },
});