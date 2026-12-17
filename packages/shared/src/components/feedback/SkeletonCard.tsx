
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { radii, spacing, useSkyZivTheme } from '../../theme';
import { Skeleton } from './Skeleton';
import { SkeletonText } from './SkeletonText';

interface SkeletonCardProps {
  imageHeight?: number;
}

export const SkeletonCard: React.FC<SkeletonCardProps> = ({
  imageHeight = 160,
}) => {
  const { colors } = useSkyZivTheme();
  return (
    <View style={[styles.card, { backgroundColor: colors.surfaceElevated, borderColor: colors.border }]}>
      <Skeleton
        width="100%"
        height={imageHeight}
        borderRadius={radii.md}
      />

      <View style={styles.content}>
        <Skeleton width="70%" height={18} />

        <SkeletonText
          lines={2}
          lineHeight={12}
          spacing={7}
        />

        <View style={styles.footer}>
          <Skeleton width={75} height={16} />
          <Skeleton width={85} height={32} borderRadius={8} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radii.lg,
    borderWidth: 1,
    padding: spacing.md,
    gap: spacing.md,
  },
  content: {
    gap: spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
