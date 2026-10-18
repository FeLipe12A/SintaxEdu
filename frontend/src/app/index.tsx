import { Redirect } from 'expo-router';

export default function Index() {
  // Redireciona para o fluxo principal com abas de navegação
  return <Redirect href="/(tabs)" />;
}
