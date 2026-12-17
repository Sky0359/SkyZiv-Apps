
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Skeleton } from './Skeleton';
import { SkeletonText } from './SkeletonText';

interface SkeletonCardProps {
  imageHeight?: number;
}

export const SkeletonCard: React.FC<SkeletonCardProps> = ({
  imageHeight = 160,
}) => {
  return (
    <View style={styles.card}>
      <Skeleton
        width="100%"
        height={imageHeight}
        borderRadius={12}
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
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 12,
    gap: 12,
  },
  content: {
    gap: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
