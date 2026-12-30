import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router/js-tabs';
import type { IconName } from '../../components/ui.tsx';
import { useColors } from '../../lib/theme.ts';

const TABS: { name: string; title: string; icon: IconName }[] = [
  { name: 'index', title: 'Dashboard', icon: 'stats-chart' },
  { name: 'requests', title: 'Requests', icon: 'notifications' },
  { name: 'customers', title: 'Customers', icon: 'people' },
  { name: 'program', title: 'Loyalty', icon: 'ribbon' },
  { name: 'profile', title: 'Profile', icon: 'person' },
];

export default function OwnerTabs() {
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
