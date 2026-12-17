export interface ThemeColors {
  primary: string;
  primaryDark: string;
  primaryLight: string;
  accent: string;
  background: string;
  surface: string;
  surfaceElevated: string;
  surfaceMuted: string;
  surfaceMint: string;
  surfaceBlue: string;
  surfaceSuccess: string;
  surfaceWarning: string;
  surfaceDanger: string;
  surfaceInfo: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  textOnPrimary: string;
  textOnDarkSurface: string;
  heroHighlight: string;
  heroOverlay: string;
  heroOverlaySoft: string;
  ratingStar: string;
  border: string;
  borderStrong: string;
  focusRing: string;
  error: string;
  success: string;
  warning: string;
  info: string;
  infoStrong: string;
  disabled: string;
  overlay: string;
}

export const lightColors: ThemeColors = {
  primary: '#087A49',
  primaryDark: '#064E3B',
  primaryLight: '#D1FAE5',
  accent: '#0F9D68',
  background: '#FFFFFF',
  surface: '#F8FAFC',
  surfaceElevated: '#FFFFFF',
  surfaceMuted: '#F1F5F9',
  surfaceMint: '#F0FAF4',
  surfaceBlue: '#EAF4FA',
  surfaceSuccess: '#ECFDF3',
  surfaceWarning: '#FFFAEB',
  surfaceDanger: '#FEF2F2',
  surfaceInfo: '#EFF6FF',
  text: '#111827',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  textOnPrimary: '#FFFFFF',
  textOnDarkSurface: '#F3F4F6',
  heroHighlight: '#86EFAC',
  heroOverlay: 'rgba(5, 20, 18, 0.58)',
  heroOverlaySoft: 'rgba(255, 255, 255, 0.65)',
  ratingStar: '#F59E0B',
  border: '#E5E7EB',
  borderStrong: '#D1D5DB',
  focusRing: '#A7F3D0',
  error: '#DC2626',
  success: '#16A34A',
  warning: '#D97706',
  info: '#3C9FFE',
  infoStrong: '#0274DF',
  disabled: '#D1D5DB',
  overlay: 'rgba(17, 24, 39, 0.55)',
};

export const darkColors: ThemeColors = {
  primary: '#34D399',
  primaryDark: '#064E3B',
  primaryLight: '#064E3B',
  accent: '#6EE7B7',
  background: '#0B1220',
  surface: '#111827',
  surfaceElevated: '#172235',
  surfaceMuted: '#1F2937',
  surfaceMint: '#102A22',
  surfaceBlue: '#14283A',
  surfaceSuccess: '#123323',
  surfaceWarning: '#382B12',
  surfaceDanger: '#3A1D24',
  surfaceInfo: '#172B46',
  text: '#F9FAFB',
  textSecondary: '#CBD5E1',
  textMuted: '#94A3B8',
  textOnPrimary: '#052E1B',
  textOnDarkSurface: '#E2E8F0',
  heroHighlight: '#A7F3D0',
  heroOverlay: 'rgba(2, 6, 23, 0.68)',
  heroOverlaySoft: 'rgba(255, 255, 255, 0.58)',
  ratingStar: '#FBBF24',
  border: '#273449',
  borderStrong: '#3B4A60',
  focusRing: '#065F46',
  error: '#F87171',
  success: '#4ADE80',
  warning: '#FBBF24',
  info: '#60A5FA',
  infoStrong: '#1D4ED8',
  disabled: '#475569',
  overlay: 'rgba(2, 6, 23, 0.72)',
};

/** Backward-compatible default palette used by existing components. */
export const colors = lightColors;
