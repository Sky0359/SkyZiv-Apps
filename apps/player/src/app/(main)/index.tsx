
import React from 'react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, SlidersHorizontal } from 'lucide-react-native';
import { router } from 'expo-router';
import {
  SportsHeroSearch,
  VenueCard,
  ResponsiveContainer,
  colors,
  spacing,
  radii,
  typography,
  Skeleton,
  SkeletonCard,
  venueService,
} from '@skyziv/shared';
import type { Venue } from '@skyziv/shared';
import { heroSlides } from '@/features/home/data/heroSlides';

const sportIcons: Record<string, string> = {
  football: '⚽', futsal: '⚽', badminton: '🏸', cricket: '🏏',
  tennis: '🎾', basketball: '🏀', swimming: '🏊',
};

function getPrice(venue: Venue): number | null {
  const prices = venue.sports.flatMap((sport) =>
    sport.resources.filter((resource) => resource.isActive).map((resource) => resource.pricePerHour),
  );
  return prices.length ? Math.min(...prices) : null;
}

function HomeSkeleton() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.pageContent}>
        <Skeleton width="100%" height={190} borderRadius={radii.card} />
        <View style={styles.skeletonGap}><Skeleton width="100%" height={50} /></View>
        <Skeleton width={160} height={22} />
        <View style={styles.skeletonGap}><SkeletonCard /><SkeletonCard /></View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function HomeScreen() {
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [selectedSport, setSelectedSport] = useState('All');

  const loadVenues = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError('');
    try {
      const result = await venueService.getAll(undefined, signal);
      if (!signal?.aborted) setVenues(result);
    } catch (cause) {
      if (!signal?.aborted) {
        setError(cause instanceof Error ? cause.message : 'Unable to load venues.');
      }
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadVenues(controller.signal);
    return () => controller.abort();
  }, [loadVenues]);

  const sports = useMemo(() => {
    const names = new Set(venues.flatMap((venue) => venue.sports.map((sport) => sport.sportName)));
    return [...names].sort();
  }, [venues]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return venues.filter((venue) => {
      const matchesQuery = !query ||
        venue.name.toLowerCase().includes(query) ||
        venue.location.toLowerCase().includes(query) ||
        venue.sports.some((sport) => sport.sportName.toLowerCase().includes(query));
      const matchesSport = selectedSport === 'All' ||
        venue.sports.some((sport) => sport.sportName === selectedSport);
      return matchesQuery && matchesSport;
    });
  }, [venues, search, selectedSport]);

  if (loading && venues.length === 0) return <HomeSkeleton />;

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView contentContainerStyle={styles.pageContent} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <ResponsiveContainer maxWidth={1440}>
          <View style={styles.hero}>
            <SportsHeroSearch
              slides={heroSlides}
              onBookNow={() => router.push('/(main)/explore')}
            />
          </View>

          <View style={styles.searchRow}>
            <Search size={19} color={colors.textSecondary} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search venues, locations or sports"
              placeholderTextColor={colors.textMuted}
              accessibilityLabel="Search venues, locations or sports"
              returnKeyType="search"
              style={styles.searchInput}
            />
            <SlidersHorizontal size={19} color={colors.primary} />
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Play your sport</Text>
              {selectedSport !== 'All' && (
                <Pressable onPress={() => setSelectedSport('All')}>
                  <Text style={styles.link}>Clear</Text>
                </Pressable>
              )}
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.sportList}>
              {['All', ...sports].map((sport) => {
                const selected = selectedSport === sport;
                return (
                  <Pressable key={sport} onPress={() => setSelectedSport(sport)} style={[styles.sportChip, selected && styles.sportChipSelected]}>
                    <Text style={styles.sportEmoji}>{sport === 'All' ? '🏟️' : (sportIcons[sport.toLowerCase()] ?? '🏅')}</Text>
                    <Text style={[styles.sportText, selected && styles.sportTextSelected]}>{sport}</Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>Featured venues</Text>
                <Text style={styles.subtitle}>Find a place to play today</Text>
              </View>
              <Pressable onPress={() => router.push('/(main)/explore')}>
                <Text style={styles.link}>View all</Text>
              </Pressable>
            </View>

            {error ? (
              <View style={styles.stateCard}>
                <Text style={styles.stateTitle}>Couldn't load venues</Text>
                <Text style={styles.stateMessage}>{error}</Text>
                <Pressable onPress={() => void loadVenues()} style={styles.retryButton}>
                  <Text style={styles.retryText}>Try again</Text>
                </Pressable>
              </View>
            ) : filtered.length ? (
              filtered.map((venue) => (
                <VenueCard
                  key={venue.id}
                  name={venue.name}
                  image={{ uri: venue.image }}
                  rating={venue.rating}
                  reviewCount={venue.reviewCount}
                  location={venue.location}
                  hourlyPrice={getPrice(venue)}
                  sports={venue.sports.map((sport) => sport.sportName)}
                  amenities={venue.amenities}
                  onPress={() => router.push({ pathname: '/venue/[id]', params: { id: venue.id } })}
                />
              ))
            ) : (
              <View style={styles.stateCard}>
                <Text style={styles.stateTitle}>No venues found</Text>
                <Text style={styles.stateMessage}>Try another search or sport category.</Text>
                <Pressable onPress={() => { setSearch(''); setSelectedSport('All'); }}>
                  <Text style={styles.link}>Clear search and filters</Text>
                </Pressable>
              </View>
            )}
            {loading && <ActivityIndicator color={colors.primary} style={styles.refreshIndicator} />}
          </View>
        </ResponsiveContainer>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  pageContent: { paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: 112 },
  hero: { marginBottom: spacing.lg },
  searchRow: { minHeight: 52, borderWidth: 1, borderColor: colors.border, borderRadius: radii.lg, paddingHorizontal: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, backgroundColor: colors.surface },
  searchInput: { flex: 1, color: colors.text, ...typography.body },
  section: { marginTop: spacing.xl },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  sectionTitle: { color: colors.text, ...typography.heading, fontWeight: '700' },
  subtitle: { color: colors.textSecondary, ...typography.caption, marginTop: 3 },
  link: { color: colors.primary, ...typography.bodyMedium, fontWeight: '700' },
  sportList: { gap: spacing.sm, paddingBottom: spacing.xs },
  sportChip: { minHeight: 48, paddingHorizontal: spacing.md, borderRadius: radii.pill, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.background, flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  sportChipSelected: { backgroundColor: colors.primaryLight, borderColor: colors.primary },
  sportEmoji: { fontSize: 17 },
  sportText: { color: colors.textSecondary, ...typography.bodySmall, fontWeight: '600' },
  sportTextSelected: { color: colors.primaryDark },
  stateCard: { borderRadius: radii.card, backgroundColor: colors.surface, padding: spacing.xl, alignItems: 'center', gap: spacing.sm },
  stateTitle: { color: colors.text, ...typography.title },
  stateMessage: { color: colors.textSecondary, ...typography.bodySmall, textAlign: 'center' },
  retryButton: { marginTop: spacing.sm, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm, borderRadius: radii.md, backgroundColor: colors.primary },
  retryText: { color: colors.textOnPrimary, fontWeight: '700' },
  refreshIndicator: { marginTop: spacing.md },
  skeletonGap: { gap: spacing.md, marginVertical: spacing.lg },
});
