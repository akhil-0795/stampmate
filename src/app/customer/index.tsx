import { useState } from 'react';
import { StampCard } from '../../components/StampCard.tsx';
import { Body, Button, EmptyState, Screen } from '../../components/ui.tsx';

export default function MyCards() {
  const [demo, setDemo] = useState(false);
  const [stamps, setStamps] = useState(0);
  return (
    <Screen>
      <EmptyState icon="card" title="No loyalty cards yet" message="Scan a shop's QR code to start a card (Phase 3)." />
      <Button secondary label={demo ? 'Hide example card' : 'See an example card'} onPress={() => setDemo(!demo)} />
      {demo && (
        <>
          <Body muted>Example only. It is not saved and earns nothing.</Body>
          <StampCard shopName="Example Tea Point" rewardName="1 free tea" stamps={stamps} threshold={4} />
          <Button label={stamps === 4 ? 'Start example again' : 'Add example stamp'}
            onPress={() => setStamps(stamps === 4 ? 0 : stamps + 1)} />
        </>
      )}
    </Screen>
  );
}
