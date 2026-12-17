
import React from 'react';
import { Fragment, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { venueService, colors } from '@skyziv/shared';

type Sport = Awaited<ReturnType<typeof venueService.getSports>>[number];
type Venue = Awaited<ReturnType<typeof venueService.getAll>>[number];

const COLORS = {
  primary: colors.primary,
  primaryDark: colors.primaryDark,
  primaryLight: colors.primaryLight,
  background: colors.background,
  surface: colors.surface,
  text: colors.text,
  secondary: colors.textSecondary,
  border: colors.border,
};

function getVenuePrice(venue: Venue, sportId?: string) {
  const matchingSports = sportId
    ? venue.sports.filter((sport) => sport.sportId === sportId)
    : venue.sports;

  const prices = matchingSports
    .flatMap((sport) => sport.resources)
    .filter((resource) => resource.isActive)
    .map((resource) => resource.pricePerHour);

  if (prices.length === 0) {
    return 'Price on request';
  }

  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);

  if (minPrice === maxPrice) {
    return `₹${minPrice.toLocaleString('en-IN')}/hour`;
  }

  return `₹${minPrice.toLocaleString('en-IN')} – ₹${maxPrice.toLocaleString('en-IN')}/hour`;
}

export default function ExploreScreen() {
  const [sports, setSports] = useState<Sport[]>([]);
  const [venues, setVenues] = useState<Venue[]>([]);
  const [selectedSportId, setSelectedSportId] = useState<string | undefined>();
  const [loadingSports, setLoadingSports] = useState(true);
  const [loadingVenues, setLoadingVenues] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const loadSports = async () => {
      try {
        const result = await venueService.getSports(controller.signal);

        if (isMounted) {
          setSports(result);
        }
      } catch {
        if (isMounted) {
          setError('Unable to load sports. Please try again.');
        }
      } finally {
        if (isMounted) {
          setLoadingSports(false);
        }
      }
    };

    loadSports();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const loadVenues = async () => {
      try {
        setLoadingVenues(true);
        setError(null);

        const result = await venueService.getAll(
          selectedSportId ? { sportId: selectedSportId } : undefined,
          controller.signal,
        );

        if (isMounted) {
          setVenues(result);
        }
      } catch {
        if (isMounted) {
          setError('Unable to load venues. Please try again.');
          setVenues([]);
        }
      } finally {
        if (isMounted) {
          setLoadingVenues(false);
        }
      }
    };

    loadVenues();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [selectedSportId]);

  const filteredVenues = venues.filter((venue) => {
    const query = search.trim().toLowerCase();
    return !query || venue.name.toLowerCase().includes(query) || venue.location.toLowerCase().includes(query) || venue.sports.some((sport) => sport.sportName.toLowerCase().includes(query));
  });

  const openVenue = (venueId: string) => {
    router.push({
      pathname: '/venue/[id]',
      params: {
        id: venueId,
        ...(selectedSportId ? { sportId: selectedSportId } : {}),
      },
    });
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.heading}>Explore</Text>
        <Text style={styles.subtitle}>
          Find the perfect place to play
        </Text>
      </View>

      <View style={{ marginHorizontal: 20, marginTop: 12, marginBottom: 8, paddingHorizontal: 14, minHeight: 48, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.surface, flexDirection: 'row', alignItems: 'center' }}>
        <TextInput value={search} onChangeText={setSearch} placeholder="Search venues, locations or sports" placeholderTextColor={colors.textMuted} accessibilityLabel="Search venues, locations or sports" style={{ flex: 1, color: COLORS.text, minHeight: 46 }} />
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Sports Categories</Text>
          <Text style={styles.sectionHint}>Choose your sport</Text>
        </View>

        {loadingSports ? (
          <ActivityIndicator color={COLORS.primary} />
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.sportsList}
          >
            <Pressable
              onPress={() => setSelectedSportId(undefined)}
              style={[
                styles.sportCard,
                !selectedSportId && styles.selectedSportCard,
              ]}
            >
              <Text style={styles.sportEmoji}>🏟️</Text>
              <Text
                style={[
                  styles.sportName,
                  !selectedSportId && styles.selectedSportName,
                ]}
              >
                All
              </Text>
            </Pressable>

            {sports.map((sport) => {
              const isSelected = selectedSportId === sport.id;

              return (
                <Pressable
                  key={sport.id}
                  onPress={() =>
                    setSelectedSportId(isSelected ? undefined : sport.id)
                  }
                  style={[
                    styles.sportCard,
                    isSelected && styles.selectedSportCard,
                  ]}
                >
                  <Text style={styles.sportEmoji}>
                    {sport.name.toLowerCase().includes('football')
                      ? '⚽'
                      : sport.name.toLowerCase().includes('cricket')
                        ? '🏏'
                        : sport.name.toLowerCase().includes('badminton')
                          ? '🏸'
                          : sport.name.toLowerCase().includes('tennis')
                            ? '🎾'
                            : '🏅'}
                  </Text>
                  <Text
                    numberOfLines={1}
                    style={[
                      styles.sportName,
                      isSelected && styles.selectedSportName,
                    ]}
                  >
                    {sport.name}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        )}
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>All Venues</Text>
            <Text style={styles.sectionHint}>
              {selectedSportId
                ? 'Venues offering your selected sport'
                : 'Discover places near you'}
            </Text>
          </View>

          {selectedSportId && (
            <Pressable onPress={() => setSelectedSportId(undefined)}>
              <Text style={styles.clearFilter}>Clear filter</Text>
            </Pressable>
          )}
        </View>

        {error && (
          <Text style={styles.errorText}>{error}</Text>
        )}

        {loadingVenues ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={styles.loadingText}>Finding venues...</Text>
          </View>
        ) : filteredVenues.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🏟️</Text>
            <Text style={styles.emptyTitle}>No venues found</Text>
            <Text style={styles.emptyText}>
              Try selecting another sport or viewing all venues.
            </Text>
            {selectedSportId && (
              <Pressable
                onPress={() => setSelectedSportId(undefined)}
                style={styles.clearButton}
              >
                <Text style={styles.clearButtonText}>View all venues</Text>
              </Pressable>
            )}
          </View>
        ) : (
          <View style={styles.venuesList}>
            {filteredVenues.map((venue) => (
              <Pressable
                key={venue.id}
                onPress={() => openVenue(venue.id)}
                style={({ pressed }) => [
                  styles.venueCard,
                  pressed && styles.pressed,
                ]}
              >
                <Image
                  source={{ uri: venue.image }}
                  style={styles.venueImage}
                  contentFit="cover"
                  transition={200}
                />

                <View style={styles.venueInfo}>
                  <View style={styles.venueTitleRow}>
                    <Text style={styles.venueName} numberOfLines={1}>
                      {venue.name}
                    </Text>
                    <Text style={styles.rating}>
                      ★ {venue.rating.toFixed(1)}
                    </Text>
                  </View>

                  <Text style={styles.location} numberOfLines={1}>
                    📍 {venue.location}
                  </Text>

                  <Text style={styles.sportsText} numberOfLines={1}>
                    {venue.sports
                      .map((sport) => sport.sportName)
                      .join(' • ')}
                  </Text>

                  <View style={styles.venueFooter}>
                    <Text style={styles.price}>
                      {getVenuePrice(venue, selectedSportId)}
                    </Text>
                    <Text style={styles.reviews}>
                      ({venue.reviewCount} reviews)
                    </Text>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    paddingBottom: 32,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.secondary,
    marginTop: 5,
  },
  section: {
    marginTop: 12,
  },
  sectionHeader: {
    paddingHorizontal: 20,
    marginBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: COLORS.text,
  },
  sectionHint: {
    fontSize: 12,
    color: COLORS.secondary,
    marginTop: 4,
  },
  sportsList: {
    paddingHorizontal: 20,
    gap: 12,
  },
  sportCard: {
    width: 94,
    height: 94,
    borderRadius: 16,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
  selectedSportCard: {
    backgroundColor: COLORS.primaryLight,
    borderColor: COLORS.primary,
  },
  sportEmoji: {
    fontSize: 27,
    marginBottom: 8,
  },
  sportName: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.text,
  },
  selectedSportName: {
    color: COLORS.primaryDark,
  },
  venuesList: {
    paddingHorizontal: 20,
    gap: 16,
  },
  venueCard: {
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.background,
  },
  venueImage: {
    width: '100%',
    height: 180,
    backgroundColor: COLORS.surface,
  },
  venueInfo: {
    padding: 14,
  },
  venueTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  venueName: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  rating: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.warning,
  },
  location: {
    color: COLORS.secondary,
    fontSize: 13,
    marginTop: 7,
  },
  sportsText: {
    color: COLORS.secondary,
    fontSize: 12,
    marginTop: 8,
  },
  venueFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 13,
    gap: 8,
    flexWrap: 'wrap',
  },
  price: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: '700',
  },
  reviews: {
    color: COLORS.secondary,
    fontSize: 11,
  },
  clearFilter: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  loadingContainer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    color: COLORS.secondary,
  },
  emptyContainer: {
    marginHorizontal: 20,
    padding: 28,
    borderRadius: 16,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
  },
  emptyEmoji: {
    fontSize: 34,
  },
  emptyTitle: {
    marginTop: 12,
    fontSize: 17,
    fontWeight: '700',
    color: COLORS.text,
  },
  emptyText: {
    marginTop: 6,
    textAlign: 'center',
    color: COLORS.secondary,
    fontSize: 13,
  },
  clearButton: {
    marginTop: 16,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
  },
  clearButtonText: {
    color: colors.background,
    fontWeight: '600',
  },
  errorText: {
    marginHorizontal: 20,
    marginBottom: 12,
    color: colors.error,
    fontSize: 13,
  },
  pressed: {
    opacity: 0.85,
  },
});
