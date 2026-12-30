import { EmptyState, Screen } from '../../components/ui.tsx';

export default function Discover() {
  return (
    <Screen>
      <EmptyState icon="storefront" title="No shops yet" message="Participating shops will be listed here once the database is connected (Phase 2). Nearby search comes in Phase 5." />
    </Screen>
  );
}
