import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Body, Button, Card, Field, Screen, Title } from '../../components/ui.tsx';
import { signOut } from '../../lib/auth.ts';
import { getMyBusinesses, registerBusiness } from '../../lib/business.ts';
import { usePreview } from '../../lib/preview.tsx';
import { supabase } from '../../lib/supabase.ts';

type BusinessInfo = {
  id: string;
  name: string;
  description: string | null;
  address: string | null;
  created_at: string;
};

export default function Profile() {
  const { setRole } = usePreview();
  const router = useRouter();

  const [checking, setChecking] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [business, setBusiness] = useState<BusinessInfo | null>(null);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const loadData = async () => {
    setChecking(true);
    setError(null);
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const user = sessionData.session?.user;
      if (!user) {
        setUserEmail(null);
        setBusiness(null);
        return;
      }

      setUserEmail(user.email ?? 'Signed-in user');
      const memberships = await getMyBusinesses();
      const first = memberships?.[0]?.businesses as unknown as BusinessInfo | null;
      setBusiness(first ?? null);
    } catch (err: any) {
      setError(err?.message ?? 'Could not load business profile.');
    } finally {
      setChecking(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRegister = async () => {
    if (!name.trim()) {
      setError('Business name is required.');
      return;
    }
    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      await registerBusiness(
        name.trim(),
        description.trim() || undefined,
        address.trim() || undefined
      );
      setName('');
      setDescription('');
      setAddress('');
      setMessage('Business registered!');
      await loadData();
    } catch (err: any) {
      setError(err?.message ?? 'Could not register business.');
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch {
      // ignore if already signed out
    }
    setRole(null);
    router.replace('/');
  };

  if (checking) {
    return (
      <Screen>
        <Card>
          <Body>Loading profile...</Body>
        </Card>
      </Screen>
    );
  }

  if (!userEmail) {
    return (
      <Screen>
        <Card>
          <Body>You are previewing the owner screens. No account is signed in.</Body>
        </Card>
        <Button secondary label="Leave preview" onPress={() => setRole(null)} />
      </Screen>
    );
  }

  return (
    <Screen>
      <Title>Owner Profile</Title>
      <Card>
        <Body muted>Signed in as</Body>
        <Body>{userEmail}</Body>
      </Card>

      {business ? (
        <Card>
          <Title>{business.name}</Title>
          {business.description ? <Body>{business.description}</Body> : null}
          {business.address ? <Body muted>{business.address}</Body> : null}
        </Card>
      ) : (
        <>
          <Title>Register your business</Title>
          <Field
            label="Business name"
            value={name}
            onChangeText={setName}
          />
          <Field
            label="Description (optional)"
            value={description}
            onChangeText={setDescription}
          />
          <Field
            label="Address (optional)"
            value={address}
            onChangeText={setAddress}
          />
          <Button
            label={saving ? 'Saving...' : 'Register business'}
            onPress={saving ? () => {} : handleRegister}
          />
        </>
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

      <Button secondary label="Sign out" onPress={handleSignOut} />
    </Screen>
  );
}