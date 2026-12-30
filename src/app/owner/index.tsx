import { StyleSheet, Text, View } from 'react-native';
import { Body, Card, Screen } from '../../components/ui.tsx';
import { useColors } from '../../lib/theme.ts';

const STATS = [
  'Registered customers', 'Active customers', 'Repeat customers', 'Inactive customers',
  'Approved stamps', 'Pending requests', 'Rewards unlocked', 'Rewards redeemed',
];

export default function Dashboard() {
  const c = useColors();
  return (
    <Screen>
      <Body muted>Figures will come from your shop's real records (Phase 5). Nothing is estimated.</Body>
      <View style={styles.grid}>
        {STATS.map((label) => (
          <View key={label} style={styles.tile}>
            <Card>
              <Text accessibilityLabel={`${label}: no data yet`} style={[styles.value, { color: c.text }]}>—</Text>
              <Body muted>{label}</Body>
            </Card>
          </View>
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  tile: { width: '48%' },
  value: { fontSize: 30, fontWeight: '700' },
});
