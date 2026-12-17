/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';
import { lightColors, darkColors, spacing as designSpacing } from '@skyziv/shared/theme';

export const Colors = {
  light: {
    text: lightColors.text,
    background: lightColors.background,
    backgroundElement: lightColors.surface,
    backgroundSelected: lightColors.surfaceMuted,
    textSecondary: lightColors.textSecondary,
    border: lightColors.border,
  },
  dark: {
    text: darkColors.text,
    background: darkColors.background,
    backgroundElement: darkColors.surface,
    backgroundSelected: darkColors.surfaceMuted,
    textSecondary: darkColors.textSecondary,
    border: darkColors.border,
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: designSpacing.xxs,
  one: designSpacing.xs,
  two: designSpacing.sm,
  three: designSpacing.lg,
  four: designSpacing.xl,
  five: designSpacing.xxl,
  six: designSpacing.section,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
