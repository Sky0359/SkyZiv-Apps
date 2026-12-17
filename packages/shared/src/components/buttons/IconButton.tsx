import type { ReactNode } from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { radii, useSkyZivTheme } from '../../theme';

export interface IconButtonProps {
  icon: ReactNode;
  label: string;
  onPress: () => void;
  size?: number;
  variant?: 'filled' | 'outlined' | 'ghost';
  disabled?: boolean;
  accessibilityHint?: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
}

export function IconButton({
  icon,
  label,
  onPress,
  size = 44,
  variant = 'outlined',
  disabled = false,
  accessibilityHint,
  testID,
  style,
}: IconButtonProps) {
  const { colors } = useSkyZivTheme();
  const variantStyle = {
    filled: { backgroundColor: colors.surfaceMint },
    outlined: { backgroundColor: colors.background, borderColor: colors.border, borderWidth: 1 },
    ghost: { backgroundColor: 'transparent' },
  }[variant];
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      hitSlop={4}
      testID={testID}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        { width: Math.max(44, size), height: Math.max(44, size), borderRadius: Math.min(radii.md, Math.max(44, size) / 3) },
        variantStyle,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      {icon}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { alignItems: 'center', justifyContent: 'center' },
  disabled: { opacity: 0.45 },
  pressed: { opacity: 0.75 },
});
