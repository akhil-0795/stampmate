import { useEffect, useState } from 'react';
import { StampCard } from '../../components/StampCard.tsx';
import { Body, Button, Card, Field, Screen, Title } from '../../components/ui.tsx';
import {
  createLoyaltyProgram,
  getBusinessPrograms,
  getMyBusinesses,
} from '../../lib/business.ts';
import { isValidThreshold, MAX_THRESHOLD, MIN_THRESHOLD } from '../../lib/loyalty.ts';
import { supabase } from '../../lib/supabase.ts';

type BusinessInfo = {
  id: string;
  name: string;
};

type ProgramRow = {
  id: string;
  version: number;
  title: string;
  rule_type: 'stamps' | 'spend';
  threshold: number;
  reward_title: string;
  is_active: boolean;
  created_at: string;
};

export default function Program() {
  const [threshold, setThreshold] = useState('4');
  const [reward, setReward] = useState('1 free tea');

  const [checking, setChecking] = useState(true);
  const [signedIn, setSignedIn] = useState(false);
  const [business, setBusiness] = useState<BusinessInfo | null>(null);
  const [programs, setPrograms] = useState<ProgramRow[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const count = /^\d+$/.test(threshold) ? Number(threshold) : NaN;
  const valid = isValidThreshold(count);
  const rewardValid = reward.trim().length > 0;

  const loadPrograms = async () => {
    setChecking(true);
    setError(null);
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData.session?.user) {
        setSignedIn(false);
        setBusiness(null);
        setPrograms([]);
        return;
      }

      setSignedIn(true);
      const memberships = await getMyBusinesses();
      const first = memberships?.[0]?.businesses as unknown as BusinessInfo | null;
      setBusiness(first ?? null);

      if (first?.id) {
        const rows = (await getBusinessPrograms(first.id)) as ProgramRow[];
        setPrograms(rows ?? []);
      }
    } catch (err: any) {
      setError(err?.message ?? 'Could not load loyalty offers.');
    } finally {
      setChecking(false);
    }
  };

  useEffect(() => {
    loadPrograms();
  }, []);

  const handleSave = async () => {
    if (!business?.id || !valid || !rewardValid) return;

    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      const nextVersion = programs.length > 0 ? programs[0].version + 1 : 1;
      await createLoyaltyProgram({
        businessId: business.id,
        version: nextVersion,
        title: `Buy ${count}, get ${reward.trim()}`,
        ruleType: 'stamps',
        threshold: count,
        rewardTitle: reward.trim(),
      });
      setMessage(`Saved offer version ${nextVersion}!`);
      await loadPrograms();
    } catch (err: any) {
      setError(err?.message ?? 'Could not save loyalty offer.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Screen>
      <Title>Loyalty offer</Title>
      {checking ? (
        <Body muted>Loading...</Body>
      ) : !signedIn ? (
        <Body muted>Preview mode: try out an offer below. Sign in to save it.</Body>
      ) : !business ? (
        <Card>
          <Body>Register your business in the Profile tab first to save offers.</Body>
        </Card>
      ) : (
        <Body muted>Creating an offer for {business.name}.</Body>
      )}

      <Field
        label="Paid purchases needed"
        value={threshold}
        onChangeText={setThreshold}
        keyboardType="number-pad"
        error={
          valid
            ? undefined
            : `Enter a whole number from ${MIN_THRESHOLD} to ${MAX_THRESHOLD}.`
        }
      />
      <Field
        label="Free reward"
        value={reward}
        onChangeText={setReward}
        maxLength={60}
        error={rewardValid ? undefined : 'Enter the reward.'}
      />

      {valid && rewardValid ? (
        <StampCard
          shopName={business?.name ?? 'How customers will see it'}
          rewardName={reward.trim()}
          stamps={0}
          threshold={count}
        />
      ) : null}

      {signedIn && business && (
        <Button
          label={saving ? 'Saving...' : 'Save loyalty offer'}
          onPress={saving || !valid || !rewardValid ? () => {} : handleSave}
        />
      )}

      {error && (
        <Card>
          <Body>{error}</Body>
        </Card>
      )}
      {message && (
        <Card>
          <Body>{message}</Body>
        </Card>
      )}

      {programs.length > 0 && (
        <>
          <Title>Saved offers</Title>
          {programs.map((p) => (
            <Card key={p.id}>
              <Body>
                v{p.version}: {p.title}
              </Body>
              <Body muted>
                {p.threshold} {p.rule_type} → {p.reward_title}
              </Body>
            </Card>
          ))}
        </>
      )}
    </Screen>
  );
}