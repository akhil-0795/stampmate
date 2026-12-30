import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router/js-tabs';
import type { IconName } from '../../components/ui.tsx';
import { useColors } from '../../lib/theme.ts';

const TABS: { name: string; title: string; icon: IconName }[] = [
  { name: 'index', title: 'My cards', icon: 'card' },
  { name: 'discover', title: 'Shops', icon: 'storefront' },
  { name: 'scan', title: 'Scan', icon: 'qr-code' },
  { name: 'history', title: 'History', icon: 'time' },
  { name: 'profile', title: 'Profile', icon: 'person' },
];

export default function CustomerTabs() {
  const c = useColors();
  return (
    <Tabs screenOptions={{
      headerStyle: { backgroundColor: c.card }, headerTintColor: c.text,
      tabBarStyle: { backgroundColor: c.card, borderTopColor: c.border },
      tabBarActiveTintColor: c.primary, tabBarInactiveTintColor: c.muted,
    }}>
      {TABS.map((tab) => (
        <Tabs.Screen key={tab.name} name={tab.name} options={{
          title: tab.title,
          tabBarIcon: ({ focused, size }) => <Ionicons name={tab.icon} color={focused ? c.primary : c.muted} size={size} />,
        }} />
      ))}
    </Tabs>
  );
}
