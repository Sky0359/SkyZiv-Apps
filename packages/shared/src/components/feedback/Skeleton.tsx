import React, { useEffect, useRef } from 'react';
import {
  Animated,
  type DimensionValue,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useSkyZivTheme } from '../../theme';

export interface SkeletonProps {
  width?: DimensionValue;
  height?: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
  animated?: boolean;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  width = '100%',
  height = 16,
  borderRadius = 8,
  style,
  animated = true,
}) => {
  const { colors } = useSkyZivTheme();
  const opacity = useRef(new Animated.Value(0.55)).current;

  useEffect(() => {
    if (!animated) {
      opacity.setValue(0.7);
      return;
    }

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 750,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.4,
          duration: 750,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();
    return () => animation.stop();
  }, [animated, opacity]);

  return (
    <Animated.View
      accessibilityLabel="Loading content"
      style={[
        { width, height, borderRadius, backgroundColor: colors.surfaceMuted, opacity },
        style,
      ]}
    />
  );
};
