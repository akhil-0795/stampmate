import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Body, Button, Card, Field, Screen, Title } from '../components/ui.tsx';
import { signInWithEmail, signUpWithEmail } from '../lib/auth.ts';
import { usePreview } from '../lib/preview.tsx';
import { validateAuth, type AuthErrors, type AuthMode, type Role } from '../lib/validation.ts';

export default function Auth() {
  const params = useLocalSearchParams<{ role?: string; mode?: string }>();
  const role: Role = params.role === 'owner' ? 'owner' : 'customer';
  const mode: AuthMode = params.mode === 'register' ? 'register' : 'login';
  const { setRole } = usePreview();
  const router = useRouter();

  const [fields, setFields] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState<AuthErrors>({});
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const set = (key: keyof typeof fields) => (value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    setStatusMessage(null);
    setAuthError(null);
  };

  const submit = async () => {
    const found = validateAuth(mode, fields);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setLoading(true);
    setAuthError(null);
    setStatusMessage(null);

    try {
      if (mode === 'register') {
        const data = await signUpWithEmail(fields.email, fields.password, fields.name);
        if (data.session) {
          setRole(role);
          router.replace(role === 'owner' ? '/owner' : '/customer');
        } else {
          setStatusMessage(
            'Account created! Please check your email to confirm your account, then log in.'
          );
        }
      } else {
        await signInWithEmail(fields.email, fields.password);
        setRole(role);
        router.replace(role === 'owner' ? '/owner' : '/customer');
      }
    } catch (err: any) {
      setAuthError(err?.message ?? 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const action = mode === 'register' ? 'Create account' : 'Log in';

  return (
    <Screen>
      <Stack.Screen options={{ title: role === 'owner' ? 'Business owner' : 'Customer' }} />
      <Title>{action}</Title>
      {mode === 'register' && (
        <Field
          label="Your name"
          value={fields.name}
          onChangeText={set('name')}
          error={errors.name}
          autoComplete="name"
        />
      )}
      <Field
        label="Email"
        value={fields.email}
        onChangeText={set('email')}
        error={errors.email}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <Field
        label="Password"
        value={fields.password}
        onChangeText={set('password')}
        error={errors.password}
        secureTextEntry
        autoCapitalize="none"
      />
      <Button
        label={loading ? 'Please wait...' : action}
        onPress={loading ? () => {} : submit}
      />
      {authError && (
        <Card>
          <Body>{authError}</Body>
        </Card>
      )}
      {statusMessage && (
        <Card>
          <Body>{statusMessage}</Body>
        </Card>
      )}
      <Body muted center>Testing this early version?</Body>
      <Button
        secondary
        label="Preview the screens without an account"
        onPress={() => setRole(role)}
      />
    </Screen>
  );
}