
import React from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { Skeleton } from './Skeleton';
import { SkeletonCard } from './SkeletonCard';

interface ScreenSkeletonProps {
  showHeader?: boolean;
  showBanner?: boolean;
  cardCount?: number;
}

export const ScreenSkeleton: React.FC<ScreenSkeletonProps> = ({
  showHeader = true,
  showBanner = true,
  cardCount = 3,
}) => {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {showHeader && (
        <View style={styles.header}>
          <Skeleton width={42} height={42} borderRadius={12} />
          <Skeleton width="45%" height={22} />
          <Skeleton width={42} height={42} borderRadius={21} />
        </View>
      )}

      {showBanner && (
        <Skeleton
          width="100%"
          height={155}
          borderRadius={18}
        />
      )}

      <View style={styles.section}>
        <Skeleton width="50%" height={22} />
        <View style={styles.cards}>
          {Array.from({ length: cardCount }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 16,
    gap: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  section: {
    gap: 16,
  },
  cards: {
    gap: 16,
  },
});
