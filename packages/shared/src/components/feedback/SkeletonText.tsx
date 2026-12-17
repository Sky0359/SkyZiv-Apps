
import React from 'react';
import { View, ViewStyle } from 'react-native';
import { Skeleton } from './Skeleton';

interface SkeletonTextProps {
  lines?: number;
  lineHeight?: number;
  spacing?: number;
  lastLineWidth?: `${number}%`;
  style?: ViewStyle;
}

export const SkeletonText: React.FC<SkeletonTextProps> = ({
  lines = 2,
  lineHeight = 14,
  spacing = 8,
  lastLineWidth = '65%',
  style,
}) => {
  return (
    <View style={[{ gap: spacing }, style]}>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton
          key={index}
          width={index === lines - 1 ? lastLineWidth : '100%'}
          height={lineHeight}
          borderRadius={5}
        />
      ))}
    </View>
  );
};
