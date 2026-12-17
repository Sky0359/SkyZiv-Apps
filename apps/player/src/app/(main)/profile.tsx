
import React from 'react';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { LogOut, UserRound, ChevronRight } from 'lucide-react-native';
import { colors, spacing, radii, typography, profileService } from '@skyziv/shared';
import type { PlayerProfile } from '@skyziv/shared';
import { tokenStorage } from '@/utils/tokenStorage';

export default function PlayerProfileScreen() {
  const [profile, setProfile] = useState<PlayerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadProfile = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setError('');
    try {
      const response = await profileService.getMyProfile(signal);
      if (!signal?.aborted) setProfile(response.data ?? null);
    } catch (cause) {
      if (!signal?.aborted) setError(cause instanceof Error ? cause.message : 'Unable to load your profile.');
    } finally {
      if (!signal?.aborted) setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadProfile(controller.signal);
    return () => controller.abort();
  }, [loadProfile]);

  const signOut = async () => {
    await tokenStorage.removeTokens();
    router.replace('/(auth)/login');
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.heading}>My profile</Text>
      {loading ? <ActivityIndicator color={colors.primary} style={styles.loader} /> : error ? (
        <View style={styles.stateCard}>
          <Text style={styles.stateText}>{error}</Text>
          <Pressable onPress={() => void loadProfile()}><Text style={styles.link}>Try again</Text></Pressable>
        </View>
      ) : profile ? (
        <View style={styles.profileCard}>
          <View style={styles.identity}>
            {profile.profileImage ? <Image source={{ uri: profile.profileImage }} style={styles.avatar} /> : (
              <View style={styles.avatarFallback}><UserRound color={colors.primary} size={30} /></View>
            )}
            <View style={styles.identityText}>
              <Text style={styles.name}>{[profile.firstName, profile.lastName].filter(Boolean).join(' ') || 'Player'}</Text>
              <Text style={styles.muted}>{profile.email || profile.phoneNumber}</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <ProfileRow label="Nickname" value={profile.nickName || 'Not added'} />
          <ProfileRow label="Phone" value={profile.phoneNumber || 'Not available'} />
          <ProfileRow label="Email" value={profile.email || 'Not added'} />
          <ProfileRow label="Gender" value={profile.gender || 'Not added'} />
          <ProfileRow label="Date of birth" value={profile.dateOfBirth || 'Not added'} />
          <ProfileRow label="City" value={profile.city || 'Not added'} />
        </View>
      ) : (
        <View style={styles.stateCard}>
          <Text style={styles.stateText}>Your profile hasn't been loaded yet.</Text>
          <Pressable onPress={() => router.push('/(auth)/profile')}><Text style={styles.link}>Complete profile</Text></Pressable>
        </View>
      )}
      {profile && !profile.isProfileComplete && (
        <Pressable style={styles.menuRow} onPress={() => router.push('/(auth)/profile')}>
          <Text style={styles.menuLabel}>Complete your profile</Text><ChevronRight color={colors.textMuted} size={20} />
        </Pressable>
      )}
      <Pressable style={styles.signOut} onPress={() => void signOut()}>
        <LogOut color={colors.error} size={18} /><Text style={styles.signOutText}>Sign out</Text>
      </Pressable>
    </ScrollView>
  );
}

function ProfileRow({ label, value }: { label: string; value: string }) {
  return <View style={styles.row}><Text style={styles.rowLabel}>{label}</Text><Text style={styles.rowValue}>{value}</Text></View>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: 120 },
  heading: { color: colors.text, ...typography.heading, fontWeight: '800', marginBottom: spacing.lg },
  loader: { marginTop: spacing.xxl },
  profileCard: { padding: spacing.lg, borderRadius: radii.card, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.background },
  identity: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingBottom: spacing.lg },
  avatar: { width: 64, height: 64, borderRadius: 32 },
  avatarFallback: { width: 64, height: 64, borderRadius: 32, backgroundColor: colors.surfaceMint, alignItems: 'center', justifyContent: 'center' },
  identityText: { flex: 1, gap: 4 },
  name: { color: colors.text, ...typography.title, fontWeight: '700' },
  muted: { color: colors.textSecondary, ...typography.bodySmall },
  divider: { height: 1, backgroundColor: colors.border, marginBottom: spacing.sm },
  row: { paddingVertical: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border, gap: 4 },
  rowLabel: { color: colors.textMuted, ...typography.caption },
  rowValue: { color: colors.text, ...typography.bodyMedium },
  stateCard: { padding: spacing.lg, backgroundColor: colors.surface, borderRadius: radii.card, alignItems: 'center', gap: spacing.sm },
  stateText: { color: colors.textSecondary, ...typography.bodySmall, textAlign: 'center' },
  link: { color: colors.primary, fontWeight: '700' },
  menuRow: { marginTop: spacing.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.border, borderRadius: radii.lg, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  menuLabel: { color: colors.text, ...typography.bodyMedium, fontWeight: '600' },
  signOut: { marginTop: spacing.md, padding: spacing.lg, flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  signOutText: { color: colors.error, ...typography.bodyMedium, fontWeight: '700' },
});
