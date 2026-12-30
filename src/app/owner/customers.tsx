import { EmptyState, Screen } from '../../components/ui.tsx';

export default function Customers() {
  return (
    <Screen>
      <EmptyState icon="people" title="No customers yet" message="Customers who join your loyalty programme will appear here (Phase 3)." />
    </Screen>
  );
}
