import type { ReactNode } from 'react';
import {
  SafeAreaView,
  type Edge,
} from 'react-native-safe-area-context';
import type { StyleProp, ViewStyle } from 'react-native';
import { useSkyZivTheme } from '../../theme';

export interface SafeAreaScreenProps {
  children: ReactNode;
  /** Defaults to top/left/right; opt into bottom when the screen owns its bottom inset. */
  edges?: Edge[];
  style?: StyleProp<ViewStyle>;
  testID?: string;
}

/**
 * Screen-level safe-area surface. Keep bottom disabled for screens whose tab bar
 * already accounts for the bottom inset, to avoid double spacing.
 */
export function SafeAreaScreen({
  children,
  edges = ['top', 'left', 'right'],
  style,
  testID,
}: SafeAreaScreenProps) {
  const { colors } = useSkyZivTheme();

  return (
    <SafeAreaView
      edges={edges}
      testID={testID}
      style={[{ flex: 1, backgroundColor: colors.background }, style]}
    >
      {children}
    </SafeAreaView>
  );
}
