import { useCallback, useEffect, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { AppText, Badge, Card, venueService, type Venue } from '@skyziv/shared';
import { useSkyZivTheme } from '@skyziv/shared';

export default function ResourceManagementScreen() {
  const { colors } = useSkyZivTheme();
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(async () => {
    const controller = new AbortController(); setLoading(true); setError(null);
    try { setVenues(await venueService.getAll()); }
    catch (e) { if (!(e instanceof Error && 'code' in e && e.code === 'ABORTED')) setError(e instanceof Error ? e.message : 'Unable to load resources.'); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); }, [load]);
  const resources = venues.flatMap(v => v.sports.flatMap(s => s.resources.map(r => ({ venue: v.name, sport: s.sportName, resource: r }))));
  return (
    <ScrollView style={[styles.screen, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={() => void load()} tintColor={colors.primary} />}>
      <AppText variant="caption" color={colors.textSecondary}>BUSINESS OPERATIONS</AppText>
      <AppText variant="heading">Resources & pricing</AppText>
      <AppText color={colors.textSecondary}>Review courts, turfs and their current hourly prices.</AppText>
      <Card>
        <AppText variant="subtitle">Resource configuration</AppText>
        <Badge variant="warning">Read-only until owner APIs are confirmed</Badge>
        <AppText color={colors.textSecondary}>The current VenueResource contract contains resource name, hourly price, slot duration and active status. It does not define resource create/update/delete or price mutation endpoints.</AppText>
      </Card>
      <AppText variant="title">Resources ({resources.length})</AppText>
      {error ? <Card><AppText color={colors.error}>{error}</AppText><Pressable onPress={() => void load()}><AppText color={colors.primary}>Retry</AppText></Pressable></Card> : null}
      {loading && resources.length === 0 ? <AppText color={colors.textSecondary}>Loading resources…</AppText> : null}
      {!loading && resources.length === 0 && !error ? <Card><AppText color={colors.textSecondary}>No resources returned by the venue API.</AppText></Card> : null}
      {resources.map(({ venue, sport, resource }) => (
        <Card key={`${venue}-${resource.id}`} padding={16}>
          <View style={styles.row}>
            <View style={{ flex: 1, gap: 4 }}>
              <AppText variant="subtitle">{resource.name}</AppText>
              <AppText variant="bodySmall" color={colors.textSecondary}>{venue} · {sport}</AppText>
            </View>
            <Badge variant={resource.isActive ? 'success' : 'neutral'}>{resource.isActive ? 'Active' : 'Inactive'}</Badge>
          </View>
          <View style={styles.row}>
            <AppText color={colors.textSecondary} variant="bodySmall">Hourly price</AppText>
            <AppText weight="700">₹{resource.pricePerHour.toLocaleString('en-IN')}/hr</AppText>
          </View>
          <View style={styles.row}>
            <AppText color={colors.textSecondary} variant="bodySmall">Slot duration</AppText>
            <AppText weight="600">{resource.slotDurationMinutes} minutes</AppText>
          </View>
        </Card>
      ))}
      <Card>
        <AppText variant="subtitle">Operating hours</AppText>
        <Badge variant="warning">API contract missing</Badge>
        <AppText color={colors.textSecondary}>The current venue/resource types do not include weekly schedules, holidays, blackout periods or timezone rules. Avoid presenting editable hours until the backend model is supplied.</AppText>
      </Card>
    </ScrollView>
  );
}
const styles = StyleSheet.create({ screen: { flex: 1 }, content: { padding: 20, gap: 14, paddingBottom: 36 }, row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 8 } });
