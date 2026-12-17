
import type { ReactNode } from 'react';
import {
  View,
  StyleSheet,
  type ViewStyle,
  type StyleProp,
} from 'react-native';

import { spacing, useSkyZivTheme } from '../../theme';
import { useResponsive, breakpoints } from '../../hooks/useResponsive';

export interface ResponsiveContainerProps {
  children: ReactNode;
  maxWidth?: number;
  style?: StyleProp<ViewStyle>;
}

export function ResponsiveContainer({
  children,
  maxWidth = 1440,
  style,
}: ResponsiveContainerProps) {
  const { colors } = useSkyZivTheme();
  const { width } = useResponsive();

  const horizontalPadding =
    width < breakpoints.mobile ? spacing.md :
    width < breakpoints.tablet ? spacing.xl :
    spacing.xxl;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background },
        {
          maxWidth,
          paddingHorizontal: horizontalPadding,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignSelf: 'center',
  },
});
