import type { ReactNode } from 'react';
import {
  Pressable,
  View,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { radii, spacing, shadows, useSkyZivTheme } from '../../theme';

export type CardVariant = 'elevated' | 'outlined' | 'flat';

export interface CardProps {
  children: ReactNode;
  variant?: CardVariant;
  padding?: number;
  radius?: number;
  onPress?: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  testID?: string;
}

export function Card({
  children,
  variant = 'outlined',
  padding = spacing.lg,
  radius = radii.card,
  onPress,
  disabled = false,
  style,
  contentStyle,
  accessibilityLabel,
  accessibilityHint,
  testID,
}: CardProps) {
  const { colors } = useSkyZivTheme();
  const cardStyle = [
    styles.base,
    { borderRadius: radius, padding },
    { backgroundColor: variant === 'flat' ? colors.surface : colors.surfaceElevated, borderColor: variant === 'elevated' || variant === 'flat' ? 'transparent' : colors.border },
    styles[variant],
    disabled && styles.disabled,
    style,
  ];

  if (onPress) {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        hitSlop={2}
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={onPress}
        testID={testID}
        style={({ pressed }) => [cardStyle, pressed && !disabled && styles.pressed]}
      >
        <View style={contentStyle}>{children}</View>
      </Pressable>
    );
  }

  return <View testID={testID} style={cardStyle}><View style={contentStyle}>{children}</View></View>;
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
    overflow: 'hidden',
  },
  elevated: {
    borderColor: 'transparent',
    ...shadows.md,
  },
  outlined: {},
  flat: {
    borderColor: 'transparent',
  },
  disabled: { opacity: 0.55 },
  pressed: { opacity: 0.88 },
});
