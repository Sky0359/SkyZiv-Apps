import { ScrollView, StyleSheet } from 'react-native';
import { AppText, Badge, Card } from '@skyziv/shared';
import { useSkyZivTheme } from '@skyziv/shared';

export default function BookingManagementScreen() {
  const { colors } = useSkyZivTheme();
  return (
    <ScrollView style={[styles.screen, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <AppText variant="caption" color={colors.textSecondary}>BUSINESS OPERATIONS</AppText>
      <AppText variant="heading">Booking management</AppText>
      <AppText color={colors.textSecondary}>Review and manage customer reservations.</AppText>
      <Card>
        <Badge variant="warning">Backend integration required</Badge>
        <AppText variant="subtitle">Booking data is not connected yet</AppText>
        <AppText color={colors.textSecondary}>The current project does not contain confirmed owner booking-list, booking-detail, status-update, cancellation or check-in API contracts. No sample bookings or revenue totals are fabricated here.</AppText>
      </Card>
      <Card>
        <AppText variant="subtitle">Required capabilities</AppText>
        <AppText color={colors.textSecondary}>• Owner-scoped booking list with pagination</AppText>
        <AppText color={colors.textSecondary}>• Filters by date, venue, resource and status</AppText>
        <AppText color={colors.textSecondary}>• Booking detail and customer information</AppText>
        <AppText color={colors.textSecondary}>• Confirm / reject / cancel / check-in actions (as supported by backend)</AppText>
        <AppText color={colors.textSecondary}>• Payment and refund state, if applicable</AppText>
      </Card>
    </ScrollView>
  );
}
const styles = StyleSheet.create({ screen: { flex: 1 }, content: { padding: 20, gap: 14, paddingBottom: 36 } });
