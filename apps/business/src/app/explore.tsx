import { useCallback, useEffect, useState } from 'react';
import { Pressable, RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import { AppText, Badge, Card, venueService, type Venue } from '@skyziv/shared';
import { useSkyZivTheme } from '@skyziv/shared';

export default function VenueManagementScreen() {
  const { colors } = useSkyZivTheme();
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true); setError(null);
    try { setVenues(await venueService.getAll()); }
    catch (e) { if (!(e instanceof Error && 'code' in e && e.code === 'ABORTED')) setError(e instanceof Error ? e.message : 'Unable to load venues.'); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); }, [load]);

  return (
    <ScrollView style={[styles.screen, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={() => void load()} tintColor={colors.primary} />}>
      <AppText variant="caption" color={colors.textSecondary}>BUSINESS</AppText>
      <AppText variant="heading">Venue management</AppText>
      <AppText color={colors.textSecondary}>Review active venues and their published information.</AppText>
      <Card>
        <AppText variant="subtitle">Create and edit venues</AppText>
        <Badge variant="warning">Owner API required</Badge>
        <AppText color={colors.textSecondary}>The current shared API exposes venue reads only. Create, update, deactivate, image upload and ownership-scoped listing are not connected because their backend contracts are not present in this project.</AppText>
      </Card>
      {error ? <Card><AppText color={colors.error}>{error}</AppText><Pressable onPress={() => void load()}><AppText color={colors.primary}>Retry</AppText></Pressable></Card> : null}
      {loading && venues.length === 0 ? <AppText color={colors.textSecondary}>Loading venues…</AppText> : null}
      {!loading && venues.length === 0 && !error ? <Card><AppText variant="subtitle">No venues returned</AppText><AppText color={colors.textSecondary}>Check the configured API and owner access.</AppText></Card> : null}
      {venues.map(v => (
        <Card key={v.id} padding={16}>
          <View style={styles.row}>
            <View style={{ flex: 1, gap: 4 }}>
              <AppText variant="subtitle">{v.name}</AppText>
              <AppText variant="bodySmall" color={colors.textSecondary}>{v.location}</AppText>
            </View>
            <Badge variant={v.isActive ? 'success' : 'neutral'}>{v.isActive ? 'Active' : 'Inactive'}</Badge>
          </View>
          <AppText variant="bodySmall" color={colors.textSecondary}>{v.sports.map(s => s.sportName).join(' · ') || 'No sports listed'}</AppText>
          <AppText variant="caption" color={colors.textMuted}>{v.amenities.length} amenities · {v.sports.reduce((n, s) => n + s.resources.length, 0)} resources</AppText>
        </Card>
      ))}
    </ScrollView>
  );
}
const styles = StyleSheet.create({ screen: { flex: 1 }, content: { padding: 20, gap: 14, paddingBottom: 36 }, row: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 } });
