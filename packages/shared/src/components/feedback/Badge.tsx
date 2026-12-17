import type { ReactNode } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { radii, spacing, typography, useSkyZivTheme } from '../../theme';

export type BadgeVariant = 'brand' | 'success' | 'warning' | 'error' | 'info' | 'neutral';
export type BadgeSize = 'small' | 'medium';

export interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  style?: StyleProp<ViewStyle>;
}

export function Badge({ children, variant = 'neutral', size = 'medium', style }: BadgeProps) {
  const { colors } = useSkyZivTheme();
  const palette = {
    brand: { background: colors.primaryLight, text: colors.primary },
    success: { background: colors.surfaceSuccess, text: colors.success },
    warning: { background: colors.surfaceWarning, text: colors.warning },
    error: { background: colors.surfaceDanger, text: colors.error },
    info: { background: colors.surfaceInfo, text: colors.info },
    neutral: { background: colors.surfaceMuted, text: colors.textSecondary },
  };
  const tone = palette[variant];

  return (
    <View style={[styles.base, styles[size], { backgroundColor: tone.background }, style]}>
      <Text style={[styles.label, { color: tone.text }]}>{children}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignSelf: 'flex-start',
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  small: { paddingHorizontal: spacing.sm, paddingVertical: spacing.xxs },
  medium: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs },
  label: { ...typography.caption, fontWeight: '600' },
});
