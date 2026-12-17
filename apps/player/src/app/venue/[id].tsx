
import React from 'react';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, MapPin, Star } from 'lucide-react-native';
import { colors, spacing, radii, typography, venueService } from '@skyziv/shared';
import type { Venue } from '@skyziv/shared';

export default function VenueDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [venue, setVenue] = useState<Venue | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    void venueService.getById(id, controller.signal).then((result) => {
      if (active) setVenue(result);
    }).catch((cause) => {
      if (active) setError(cause instanceof Error ? cause.message : 'Unable to load venue details.');
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; controller.abort(); };
  }, [id]);

  if (loading) return <View style={styles.center}><ActivityIndicator color={colors.primary} /></View>;
  if (error || !venue) return (
    <View style={styles.center}>
      <Text style={styles.errorTitle}>{error ? 'Unable to load venue' : 'Venue not found'}</Text>
      <Text style={styles.muted}>{error || 'This venue may no longer be available.'}</Text>
      <Pressable style={styles.primaryButton} onPress={() => router.back()}><Text style={styles.primaryText}>Go back</Text></Pressable>
    </View>
  );

  const resources = venue.sports.flatMap((sport) =>
    sport.resources.filter((resource) => resource.isActive).map((resource) => ({
      ...resource, sportName: sport.sportName,
    })),
  );
  const startingPrice = resources.length ? Math.min(...resources.map((resource) => resource.pricePerHour)) : null;

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          {venue.image ? <Image source={{ uri: venue.image }} style={styles.heroImage} /> : <View style={styles.imageFallback} />}
          <Pressable style={styles.backButton} onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Go back">
            <ArrowLeft color={colors.text} size={21} />
          </Pressable>
          <View style={styles.rating}><Star color={colors.ratingStar} size={15} fill={colors.ratingStar} /><Text style={styles.ratingText}>{venue.rating.toFixed(1)}</Text><Text style={styles.reviewText}>({venue.reviewCount} reviews)</Text></View>
        </View>
        <View style={styles.content}>
          <Text style={styles.eyebrow}>SPORTS VENUE</Text>
          <Text style={styles.name}>{venue.name}</Text>
          <View style={styles.location}><MapPin color={colors.primary} size={17} /><Text style={styles.locationText}>{venue.location}</Text></View>
          <View style={styles.priceCard}>
            <View><Text style={styles.muted}>Starting from</Text><Text style={styles.price}>{startingPrice === null ? 'Price on request' : `₹${startingPrice.toLocaleString('en-IN')}`}<Text style={styles.perHour}>{startingPrice === null ? '' : ' / hour'}</Text></Text></View>
            <Text style={styles.priceHint}>{resources.length} active {resources.length === 1 ? 'resource' : 'resources'}</Text>
          </View>
          <Section title="Sports available">
            <View style={styles.chips}>{venue.sports.map((sport) => <View key={sport.sportId} style={styles.chip}><Text style={styles.chipText}>{sport.sportName}</Text></View>)}</View>
          </Section>
          <Section title="Facilities & amenities">
            {venue.amenities.length ? <View style={styles.amenities}>{venue.amenities.map((amenity) => <View key={amenity} style={styles.amenity}><Text style={styles.check}>✓</Text><Text style={styles.amenityText}>{amenity}</Text></View>)}</View> : <Text style={styles.muted}>Venue amenities have not been provided.</Text>}
          </Section>
          <Section title="Courts & resources">
            {resources.length ? resources.map((resource) => (
              <View key={resource.id} style={styles.resourceCard}>
                <View style={{ flex: 1, gap: 4 }}><Text style={styles.resourceName}>{resource.name}</Text><Text style={styles.muted}>{resource.sportName} · {resource.slotDurationMinutes} min slot</Text></View>
                <Text style={styles.resourcePrice}>₹{resource.pricePerHour.toLocaleString('en-IN')}/hr</Text>
              </View>
            )) : <Text style={styles.muted}>No active resources are currently listed.</Text>}
          </Section>
          <View style={styles.availabilityNotice}>
            <Text style={styles.noticeTitle}>Live availability is not connected yet</Text>
            <Text style={styles.noticeText}>The current backend contract does not include an availability or booking endpoint. Time slots and booking confirmation will appear here once those contracts are provided.</Text>
          </View>
        </View>
      </ScrollView>
      <View style={styles.bottomBar}>
        <View><Text style={styles.muted}>Starting price</Text><Text style={styles.bottomPrice}>{startingPrice === null ? '—' : `₹${startingPrice.toLocaleString('en-IN')}/hr`}</Text></View>
        <View style={styles.disabledButton}><Text style={styles.disabledButtonText}>Availability coming soon</Text></View>
      </View>
    </View>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return <View style={styles.section}><Text style={styles.sectionTitle}>{title}</Text>{children}</View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  scrollContent: { paddingBottom: spacing.xl },
  hero: { height: 270, position: 'relative', backgroundColor: colors.surfaceMint },
  heroImage: { width: '100%', height: '100%' },
  imageFallback: { flex: 1, backgroundColor: colors.surfaceMint },
  backButton: { position: 'absolute', top: spacing.lg, left: spacing.lg, width: 44, height: 44, borderRadius: 22, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' },
  rating: { position: 'absolute', right: spacing.md, bottom: spacing.md, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radii.md, backgroundColor: colors.background, flexDirection: 'row', alignItems: 'center', gap: 5 },
  ratingText: { color: colors.text, fontWeight: '700' },
  reviewText: { color: colors.textSecondary, ...typography.caption },
  content: { padding: spacing.lg },
  eyebrow: { color: colors.primary, ...typography.overline, marginBottom: spacing.xs },
  name: { color: colors.text, ...typography.display, fontWeight: '800' },
  location: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs, marginTop: spacing.sm },
  locationText: { color: colors.textSecondary, ...typography.body },
  priceCard: { marginTop: spacing.lg, padding: spacing.lg, backgroundColor: colors.surfaceMint, borderRadius: radii.card, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.sm },
  muted: { color: colors.textSecondary, ...typography.bodySmall },
  price: { color: colors.primary, ...typography.title, fontWeight: '800', marginTop: 3 },
  perHour: { color: colors.textSecondary, ...typography.caption, fontWeight: '400' },
  priceHint: { color: colors.primaryDark, ...typography.caption, fontWeight: '700' },
  section: { marginTop: spacing.xl, gap: spacing.md },
  sectionTitle: { color: colors.text, ...typography.title, fontWeight: '700' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: { backgroundColor: colors.surfaceMint, borderWidth: 1, borderColor: colors.primaryLight, borderRadius: radii.pill, paddingHorizontal: spacing.md, paddingVertical: spacing.sm },
  chipText: { color: colors.primaryDark, ...typography.bodySmall, fontWeight: '700' },
  amenities: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  amenity: { width: '46%', flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  check: { color: colors.primary, fontWeight: '800' },
  amenityText: { color: colors.textSecondary, ...typography.bodySmall },
  resourceCard: { padding: spacing.md, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.border, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  resourceName: { color: colors.text, ...typography.bodyMedium, fontWeight: '700' },
  resourcePrice: { color: colors.primary, ...typography.bodyMedium, fontWeight: '800' },
  availabilityNotice: { marginTop: spacing.xl, padding: spacing.lg, borderRadius: radii.card, backgroundColor: colors.surfaceWarning, gap: spacing.xs },
  noticeTitle: { color: colors.text, ...typography.bodyMedium, fontWeight: '700' },
  noticeText: { color: colors.textSecondary, ...typography.bodySmall, lineHeight: 20 },
  bottomBar: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.background, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  bottomPrice: { color: colors.text, ...typography.title, fontWeight: '800', marginTop: 2 },
  disabledButton: { minHeight: 48, borderRadius: radii.md, backgroundColor: colors.disabled, paddingHorizontal: spacing.lg, alignItems: 'center', justifyContent: 'center' },
  disabledButtonText: { color: colors.textSecondary, ...typography.bodySmall, fontWeight: '700' },
  center: { flex: 1, padding: spacing.xl, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', gap: spacing.md },
  errorTitle: { color: colors.text, ...typography.title, fontWeight: '700' },
  primaryButton: { backgroundColor: colors.primary, paddingHorizontal: spacing.lg, paddingVertical: spacing.md, borderRadius: radii.md },
  primaryText: { color: colors.textOnPrimary, fontWeight: '700' },
});
