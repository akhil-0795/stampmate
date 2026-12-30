import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Body, Button, Card, Screen, Title } from '../components/ui.tsx';
import { useColors } from '../lib/theme.ts';

export default function Welcome() {
  const c = useColors();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.background }}>
      <Screen>
        <View style={{ alignItems: 'center', gap: 8, paddingVertical: 24 }}>
          <Ionicons name="ribbon" size={72} color={c.primary} />
          <Title>StampMate</Title>
          <Body muted center>Digital stamp cards for your favourite local shops.</Body>
        </View>
        <Card>
          <Body>I am a customer</Body>
          <Button label="Customer log in" onPress={() => router.push('/auth?role=customer&mode=login')} />
          <Button secondary label="Create customer account" onPress={() => router.push('/auth?role=customer&mode=register')} />
        </Card>
        <Card>
          <Body>I own a business</Body>
          <Button label="Owner log in" onPress={() => router.push('/auth?role=owner&mode=login')} />
          <Button secondary label="Register my business" onPress={() => router.push('/auth?role=owner&mode=register')} />
        </Card>
      </Screen>
    </SafeAreaView>
  );
}
