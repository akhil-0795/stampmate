import { EmptyState, Screen } from '../../components/ui.tsx';

export default function History() {
  return (
    <Screen>
      <EmptyState icon="time" title="No history yet" message="Stamp requests, approvals and redeemed rewards will appear here (Phase 3)." />
    </Screen>
  );
}
