import { useColorScheme } from 'react-native';

const light = {
  background: '#FAF7F2', card: '#FFFFFF', text: '#1F1B16', muted: '#6B6258',
  border: '#E5DDD2', primary: '#A4471C', onPrimary: '#FFFFFF', danger: '#B3261E', success: '#2E6B3A',
};
const dark: typeof light = {
  background: '#15120F', card: '#211D19', text: '#F4EFE8', muted: '#B5ABA0',
  border: '#3A332C', primary: '#F09A6A', onPrimary: '#2A1206', danger: '#FFB4AB', success: '#8FD19B',
};

export function useColors() {
  return useColorScheme() === 'dark' ? dark : light;
}
