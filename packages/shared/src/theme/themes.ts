import { darkColors, lightColors, type ThemeColors } from './colors';

export type ThemeMode = 'light' | 'dark';

export interface SkyZivTheme {
  mode: ThemeMode;
  colors: ThemeColors;
}

export const lightTheme: SkyZivTheme = {
  mode: 'light',
  colors: lightColors,
};

export const darkTheme: SkyZivTheme = {
  mode: 'dark',
  colors: darkColors,
};

export const getTheme = (mode: ThemeMode = 'light'): SkyZivTheme =>
  mode === 'dark' ? darkTheme : lightTheme;
