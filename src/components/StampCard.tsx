import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { cardProgress } from '../lib/loyalty.ts';
import { useColors } from '../lib/theme.ts';
import { Body, Card } from './ui.tsx';

type Props = { shopName: string; rewardName: string; stamps: number; threshold: number };

export function StampCard({ shopName, rewardName, stamps, threshold }: Props) {
  const c = useColors();
  const p = cardProgress(stamps, threshold);
  const status = p.rewardReady
    ? `Reward unlocked: ${rewardName}`
    : `${p.remaining} more ${p.remaining === 1 ? 'stamp' : 'stamps'} to unlock ${rewardName}`;
  return (
    <Card>
      <Text style={[styles.shop, { color: c.text }]}>{shopName}</Text>
      <View accessible accessibilityLabel={`${p.filled} of ${p.total} stamps. ${status}`} style={styles.grid}>
        {Array.from({ length: p.total }, (_, i) => {
          const on = i < p.filled;
          return (
            <View key={i} style={[styles.slot, { borderColor: on ? c.primary : c.border, backgroundColor: on ? c.primary : 'transparent' }]}>
              {on ? <Ionicons name="checkmark" size={24} color={c.onPrimary} />
                : <Text style={{ color: c.muted }}>{i + 1}</Text>}
            </View>
          );
        })}
      </View>
      <Body muted>{status}</Body>
    </Card>
  );
}

const styles = StyleSheet.create({
  shop: { fontSize: 19, fontWeight: '700' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  slot: { width: 46, height: 46, borderRadius: 23, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
});
