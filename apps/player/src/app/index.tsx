
import React from 'react';
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { colors } from '@skyziv/shared';
import { tokenStorage } from '@/utils/tokenStorage';

export default function Index() {
  useEffect(() => {
    let active = true;
    void tokenStorage.getToken().then((token) => {
      if (!active) return;
      router.replace(token ? '/(main)' : '/(auth)/login');
    }).catch(() => {
      if (active) router.replace('/(auth)/login');
    });
    return () => { active = false; };
  }, []);

  return <View style={styles.container}><ActivityIndicator color={colors.primary} /></View>;
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
});
