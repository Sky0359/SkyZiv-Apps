import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { authService } from '../../services/auth.service';
import type { Country } from '../../types/auth.types';
import { radii, spacing, typography, useSkyZivTheme } from '../../theme';

export interface CountryPickerProps {
  selectedCountry: Country | null;
  onSelect: (country: Country) => void;
}

export function CountryPicker({ selectedCountry, onSelect }: CountryPickerProps) {
  const { colors } = useSkyZivTheme();
  const [visible, setVisible] = useState(false);
  const [countries, setCountries] = useState<Country[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    const loadCountries = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await authService.getCountries(controller.signal);

        if (!response.success) {
          throw new Error(response.message || 'Unable to load countries.');
        }

        if (!active) return;
        setCountries(response.data ?? []);

        const india = response.data?.find((country) => country.iso2Code === 'IN');
        if (india && !selectedCountry) onSelect(india);
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load countries.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void loadCountries();
    return () => {
      active = false;
      controller.abort();
    };
  }, [retryKey]);

  const filteredCountries = countries.filter((country) =>
    `${country.name} ${country.phoneCode} ${country.iso2Code}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );

  const chooseCountry = (country: Country) => {
    onSelect(country);
    setVisible(false);
    setSearch('');
  };

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={
          selectedCountry
            ? `Selected country ${selectedCountry.name}, ${selectedCountry.phoneCode}`
            : 'Select country'
        }
        onPress={() => setVisible(true)}
        style={[styles.selector, { borderColor: colors.border, backgroundColor: colors.surfaceElevated }]}
      >
        <Text style={[styles.selectorText, { color: colors.text }]}>
          {selectedCountry
            ? `${selectedCountry.iso2Code}  ${selectedCountry.phoneCode}  ▼`
            : 'Select country'}
        </Text>
      </Pressable>

      <Modal
        visible={visible}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setVisible(false)}
      >
        <View style={[styles.container, { backgroundColor: colors.background }]}>
          <View style={styles.header}>
            <Text accessibilityRole="header" style={[styles.title, { color: colors.text }]}>
              Select country
            </Text>
            <Pressable accessibilityRole="button" onPress={() => setVisible(false)}>
              <Text style={[styles.close, { color: colors.primary }]}>Close</Text>
            </Pressable>
          </View>

          <TextInput
            accessibilityLabel="Search country or calling code"
            style={[
              styles.search,
              {
                borderColor: colors.border,
                color: colors.text,
                backgroundColor: colors.surfaceElevated,
              },
            ]}
            placeholder="Search country or calling code"
            placeholderTextColor={colors.textMuted}
            value={search}
            onChangeText={setSearch}
          />

          {loading ? (
            <ActivityIndicator size="large" color={colors.primary} style={styles.loader} />
          ) : error ? (
            <View style={styles.empty}>
              <Text accessibilityRole="alert" style={[styles.error, { color: colors.error }]}>
                {error}
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => setRetryKey((value) => value + 1)}
                style={[styles.retryButton, { backgroundColor: colors.surfaceMint }]}
              >
                <Text style={[styles.retry, { color: colors.primary }]}>Try again</Text>
              </Pressable>
            </View>
          ) : (
            <FlatList
              data={filteredCountries}
              keyExtractor={(item) => item.countryGuidId}
              keyboardShouldPersistTaps="handled"
              renderItem={({ item }) => (
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{ selected: selectedCountry?.countryGuidId === item.countryGuidId }}
                  onPress={() => chooseCountry(item)}
                  style={[styles.countryRow, { borderBottomColor: colors.border }]}
                >
                  <View>
                    <Text style={[styles.countryName, { color: colors.text }]}>{item.name}</Text>
                    <Text style={[styles.countryCode, { color: colors.textSecondary }]}>
                      {item.iso2Code}
                    </Text>
                  </View>
                  <Text style={[styles.phoneCode, { color: colors.primary }]}>{item.phoneCode}</Text>
                </Pressable>
              )}
              ListEmptyComponent={
                <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                  No countries found.
                </Text>
              }
            />
          )}
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.xl, paddingTop: spacing.xxl },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  title: { ...typography.subtitle, fontWeight: '700' },
  close: { ...typography.bodySmall, fontWeight: '600' },
  selector: {
    minHeight: 52,
    justifyContent: 'center',
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderRadius: radii.lg,
  },
  selectorText: { ...typography.bodySmall, fontWeight: '600' },
  search: {
    minHeight: 48,
    borderWidth: 1,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
    ...typography.bodySmall,
  },
  loader: { marginTop: spacing.huge },
  countryRow: {
    minHeight: 66,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  countryName: { ...typography.bodySmall, fontWeight: '600' },
  countryCode: { ...typography.caption, marginTop: spacing.xxs },
  phoneCode: { ...typography.bodySmall, fontWeight: '600' },
  empty: { alignItems: 'center', marginTop: spacing.huge, gap: spacing.md },
  emptyText: { textAlign: 'center', marginTop: spacing.xl, ...typography.bodySmall },
  error: { textAlign: 'center', ...typography.bodySmall },
  retryButton: { borderRadius: radii.pill, paddingHorizontal: spacing.lg, paddingVertical: spacing.sm },
  retry: { ...typography.bodySmall, fontWeight: '600' },
});
