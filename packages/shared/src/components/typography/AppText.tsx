import type { ReactNode } from 'react';
import {
  StyleSheet,
  Text,
  type StyleProp,
  type TextStyle,
} from 'react-native';
import { typography, useSkyZivTheme } from '../../theme';

export type AppTextVariant =
  | 'display' | 'heading' | 'title' | 'subtitle'
  | 'body' | 'bodyMedium' | 'bodySmall' | 'caption' | 'overline';

export interface AppTextProps {
  children: ReactNode;
  variant?: AppTextVariant;
  color?: string;
  weight?: TextStyle['fontWeight'];
  align?: TextStyle['textAlign'];
  numberOfLines?: number;
  style?: StyleProp<TextStyle>;
  accessibilityRole?: 'header' | 'text' | 'link' | 'none';
  accessibilityLabel?: string;
  accessibilityHint?: string;
  allowFontScaling?: boolean;
  maxFontSizeMultiplier?: number;
  testID?: string;
  onPress?: () => void;
}

export function AppText({
  children,
  variant = 'body',
  color,
  weight,
  align,
  numberOfLines,
  style,
  accessibilityRole,
  accessibilityLabel,
  accessibilityHint,
  allowFontScaling = true,
  maxFontSizeMultiplier,
  testID,
  onPress,
}: AppTextProps) {
  const { colors } = useSkyZivTheme();

  return (
    <Text
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      numberOfLines={numberOfLines}
      allowFontScaling={allowFontScaling}
      maxFontSizeMultiplier={maxFontSizeMultiplier}
      testID={testID}
      onPress={onPress} 
      style={[
        typography[variant],
        styles.base,
        {
          color: color ?? colors.text,
          ...(weight ? { fontWeight: weight } : {}),
          ...(align ? { textAlign: align } : {}),
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    // Dynamic Type remains enabled; do not hard-code a max font multiplier.
    includeFontPadding: false,
  },
});
