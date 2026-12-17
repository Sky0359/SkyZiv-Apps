import { StyleSheet, Text, View } from 'react-native';

import { radii, spacing, typography, useSkyZivTheme } from '../../theme';

export interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  const { colors } = useSkyZivTheme();
  if (!message.trim()) {
    return null;
  }

  return (
    <View
      accessibilityRole="alert"
      style={[styles.container, { backgroundColor: colors.surfaceDanger, borderColor: colors.error }]}
    >
      <Text style={[styles.message, { color: colors.error }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: radii.md,
    padding: spacing.md,
  },
  message: {
    ...typography.bodySmall,
  },
});