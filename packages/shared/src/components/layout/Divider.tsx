import { View, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { useSkyZivTheme } from '../../theme';

export interface DividerProps {
  color?: string;
  thickness?: number;
  inset?: number;
  style?: StyleProp<ViewStyle>;
}

export function Divider({ color, thickness = 1, inset = 0, style }: DividerProps) {
  const { colors } = useSkyZivTheme();

  return (
    <View
      accessible={false}
      importantForAccessibility="no"
      style={[
        styles.base,
        {
          backgroundColor: color ?? colors.border,
          height: thickness,
          marginHorizontal: inset,
        },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  base: { width: '100%' },
});
