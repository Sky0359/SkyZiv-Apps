import { createContext, createElement, useContext, useMemo, type ReactNode } from 'react';
import { getTheme, type SkyZivTheme, type ThemeMode } from './themes';

const ThemeContext = createContext<SkyZivTheme>(getTheme('light'));

export interface SkyZivThemeProviderProps {
  children: ReactNode;
  mode?: ThemeMode;
  value?: SkyZivTheme;
}

export function SkyZivThemeProvider({
  children,
  mode = 'light',
  value,
}: SkyZivThemeProviderProps) {
  const theme = useMemo(() => value ?? getTheme(mode), [value, mode]);
  return createElement(ThemeContext.Provider, { value: theme }, children);
}

export function useSkyZivTheme(): SkyZivTheme {
  return useContext(ThemeContext);
}
