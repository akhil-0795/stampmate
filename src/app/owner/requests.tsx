import { EmptyState, Screen } from '../../components/ui.tsx';

export default function Requests() {
  return (
    <Screen>
      <EmptyState icon="notifications" title="No pending requests" message="Customer stamp requests will wait here for you to approve or reject (Phase 3)." />
    </Screen>
  );
}
