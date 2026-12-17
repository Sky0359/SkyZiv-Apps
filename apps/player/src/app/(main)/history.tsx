
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { History as HistoryIcon, Search } from 'lucide-react-native';
import { colors, spacing, radii, typography } from '@skyziv/shared';

export default function HistoryScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}><Text style={styles.title}>Past activity</Text><Text style={styles.subtitle}>Your completed games and previous reservations</Text></View>
      <View style={styles.empty}>
        <View style={styles.icon}><HistoryIcon color={colors.primary} size={34} /></View>
        <Text style={styles.emptyTitle}>Past bookings will appear here</Text>
        <Text style={styles.emptyText}>The backend booking-history API has not been provided yet, so this screen is not showing sample or fabricated activity.</Text>
        <Pressable style={styles.button} onPress={() => router.push('/(main)/explore')}>
          <Search color={colors.textOnPrimary} size={17} /><Text style={styles.buttonText}>Find a venue</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.lg, paddingBottom: spacing.md },
  title: { color: colors.text, ...typography.heading, fontWeight: '800' },
  subtitle: { color: colors.textSecondary, ...typography.bodySmall, marginTop: spacing.xs },
  empty: { margin: spacing.lg, marginTop: spacing.xxl, padding: spacing.xl, borderRadius: radii.card, backgroundColor: colors.surface, alignItems: 'center', gap: spacing.md },
  icon: { width: 68, height: 68, borderRadius: 34, backgroundColor: colors.surfaceMint, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { color: colors.text, ...typography.title, fontWeight: '700', textAlign: 'center' },
  emptyText: { color: colors.textSecondary, ...typography.bodySmall, textAlign: 'center', lineHeight: 20 },
  button: { marginTop: spacing.sm, minHeight: 46, paddingHorizontal: spacing.lg, borderRadius: radii.md, backgroundColor: colors.primary, flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  buttonText: { color: colors.textOnPrimary, ...typography.bodyMedium, fontWeight: '700' },
});
