import { Body, Button, Card, Screen } from '../../components/ui.tsx';
import { usePreview } from '../../lib/preview.tsx';

export default function Profile() {
  const { setRole } = usePreview();
  return (
    <Screen>
      <Card>
        <Body>You are previewing the customer screens. No account is signed in.</Body>
      </Card>
      <Button secondary label="Leave preview" onPress={() => setRole(null)} />
    </Screen>
  );
}
