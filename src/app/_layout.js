import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Início' }} />
      <Stack.Screen name="lista" options={{ title: 'Personagens' }} />
      <Stack.Screen name="detalhe" options={{ title: 'Detalhes' }} />
      <Stack.Screen name="sobre" options={{ title: 'Sobre' }} />
    </Stack>
  );
}
