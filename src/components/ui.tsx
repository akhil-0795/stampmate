import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps, ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { useColors } from '../lib/theme.ts';

export type IconName = ComponentProps<typeof Ionicons>['name'];

export function Screen({ children }: { children: ReactNode }) {
  const c = useColors();
  return (
    <ScrollView style={{ backgroundColor: c.background }} contentContainerStyle={styles.screen}
      keyboardShouldPersistTaps="handled">
      {children}
    </ScrollView>
  );
}

export function Title({ children }: { children: ReactNode }) {
  const c = useColors();
  return <Text accessibilityRole="header" style={[styles.title, { color: c.text }]}>{children}</Text>;
}

export function Body({ children, muted, center }: { children: ReactNode; muted?: boolean; center?: boolean }) {
  const c = useColors();
  return <Text style={[styles.body, { color: muted ? c.muted : c.text }, center && styles.center]}>{children}</Text>;
}

export function Card({ children }: { children: ReactNode }) {
  const c = useColors();
  return <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>{children}</View>;
}

export function Button({ label, onPress, secondary }: { label: string; onPress: () => void; secondary?: boolean }) {
  const c = useColors();
  return (
    <Pressable accessibilityRole="button" onPress={onPress}
      style={({ pressed }) => [styles.button, { borderColor: c.primary, backgroundColor: secondary ? 'transparent' : c.primary }, pressed && styles.pressed]}>
      <Text style={[styles.buttonText, { color: secondary ? c.primary : c.onPrimary }]}>{label}</Text>
    </Pressable>
  );
}

export function Field({ label, error, ...input }: TextInputProps & { label: string; error?: string }) {
  const c = useColors();
  return (
    <View style={styles.field}>
      <Text style={[styles.label, { color: c.text }]}>{label}</Text>
      <TextInput accessibilityLabel={label} placeholderTextColor={c.muted} {...input}
        style={[styles.input, { color: c.text, backgroundColor: c.card, borderColor: error ? c.danger : c.border }]} />
      {error ? <Text accessibilityLiveRegion="polite" style={{ color: c.danger }}>{error}</Text> : null}
    </View>
  );
}

export function EmptyState({ icon, title, message }: { icon: IconName; title: string; message: string }) {
  const c = useColors();
  return (
    <Card>
      <Ionicons name={icon} size={40} color={c.muted} style={styles.centerIcon} />
      <Text style={[styles.emptyTitle, { color: c.text }]}>{title}</Text>
      <Body muted center>{message}</Body>
    </Card>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 20, gap: 16, flexGrow: 1 },
  title: { fontSize: 26, fontWeight: '700' },
  body: { fontSize: 16, lineHeight: 23 },
  center: { textAlign: 'center' },
  centerIcon: { alignSelf: 'center' },
  card: { borderWidth: 1, borderRadius: 16, padding: 18, gap: 12 },
  button: { minHeight: 52, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  pressed: { opacity: 0.7 },
  buttonText: { fontSize: 17, fontWeight: '600', textAlign: 'center' },
  field: { gap: 6 },
  label: { fontSize: 15, fontWeight: '600' },
  input: { minHeight: 50, borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, fontSize: 16 },
  emptyTitle: { fontSize: 18, fontWeight: '600', textAlign: 'center' },
});
