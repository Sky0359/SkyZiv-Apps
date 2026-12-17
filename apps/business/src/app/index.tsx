import { useCallback, useEffect, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { AppText, Badge, Card, venueService, type Venue } from '@skyziv/shared';
import { useSkyZivTheme } from '@skyziv/shared';

export default function BusinessDashboardScreen() {
  const router = useRouter();
  const { colors } = useSkyZivTheme();
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await venueService.getAll();
      setVenues(result);
    } catch (e) {
      if (!(e instanceof Error && 'code' in e && e.code === 'ABORTED')) {
        setError(e instanceof Error ? e.message : 'Unable to load your venues.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const resourceCount = venues.reduce(
    (total, venue) => total + venue.sports.reduce((n, sport) => n + sport.resources.filter(r => r.isActive).length, 0),
    0,
  );

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={() => void load()} tintColor={colors.primary} />}
    >
      <View style={styles.header}>
        <View>
          <AppText variant="caption" color={colors.textSecondary}>BUSINESS OVERVIEW</AppText>
          <AppText variant="heading">Dashboard</AppText>
          <AppText color={colors.textSecondary}>Manage your sports venues</AppText>
        </View>
        <Badge variant="success">Owner workspace</Badge>
      </View>

      {error ? (
        <Card>
          <AppText variant="subtitle">Couldn’t load dashboard</AppText>
          <AppText color={colors.error}>{error}</AppText>
          <Pressable onPress={() => void load()}><AppText color={colors.primary} weight="600">Try again</AppText></Pressable>
        </Card>
      ) : null}

      <View style={styles.metrics}>
        <Metric label="Active venues" value={loading ? '—' : String(venues.length)} />
        <Metric label="Active resources" value={loading ? '—' : String(resourceCount)} />
      </View>

      <AppText variant="title">Quick actions</AppText>
      <View style={styles.actions}>
        <Action title="Manage venues" detail="Review venue details and status" onPress={() => router.push('/explore')} />
        <Action title="Resources & pricing" detail="Review courts, sports and hourly rates" onPress={() => router.push('../resources')} />
        <Action title="Operating hours" detail="Hours management requires the owner API contract" onPress={() => router.push('../resources')} />
        <Action title="Bookings" detail="View booking management availability" onPress={() => router.push('../bookings')} />
      </View>

      <View style={styles.sectionHeader}>
        <AppText variant="title">Your venues</AppText>
        <AppText color={colors.primary} weight="600" onPress={() => router.push('/explore')}>View all</AppText>
      </View>
      {loading && venues.length === 0 ? <AppText color={colors.textSecondary}>Loading venues…</AppText> : null}
      {!loading && venues.length === 0 && !error ? (
        <Card><AppText variant="subtitle">No active venues found</AppText><AppText color={colors.textSecondary}>Once your owner venues are available through the API, they’ll appear here.</AppText></Card>
      ) : null}
      {venues.slice(0, 3).map(venue => (
        <Card key={venue.id} padding={16}>
          <View style={styles.venueRow}>
            <View style={{ flex: 1, gap: 4 }}>
              <AppText variant="subtitle">{venue.name}</AppText>
              <AppText color={colors.textSecondary} variant="bodySmall">{venue.location}</AppText>
            </View>
            <Badge variant="success">Active</Badge>
          </View>
          <AppText color={colors.textSecondary} variant="caption">
            {venue.sports.length} sports · {venue.sports.reduce((n, s) => n + s.resources.filter(r => r.isActive).length, 0)} active resources
          </AppText>
        </Card>
      ))}
      <Card>
        <AppText variant="subtitle">Booking and revenue analytics</AppText>
        <AppText color={colors.textSecondary}>Booking totals, revenue, occupancy and trends are not shown until authenticated owner-specific reporting endpoints are available. Player/public venue data is not a safe substitute.</AppText>
      </Card>
    </ScrollView>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  const { colors } = useSkyZivTheme();
  return <Card style={styles.metric} padding={16}><AppText variant="display" color={colors.primary}>{value}</AppText><AppText variant="bodySmall" color={colors.textSecondary}>{label}</AppText></Card>;
}
function Action({ title, detail, onPress }: { title: string; detail: string; onPress: () => void }) {
  const { colors } = useSkyZivTheme();
  return <Card onPress={onPress} padding={14}><AppText variant="subtitle">{title}</AppText><AppText variant="bodySmall" color={colors.textSecondary}>{detail}</AppText><AppText color={colors.primary} weight="600">Open →</AppText></Card>;
}
const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, gap: 16, paddingBottom: 36 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 },
  metrics: { flexDirection: 'row', gap: 12 },
  metric: { flex: 1 },
  actions: { gap: 10 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  venueRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
});
