import { colors } from '@/constants/colors';
import { lerToken } from '@/services/sessao';
import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

type Destino = '/(tabs)' | '/login';

export default function Index() {
  const [destino, setDestino] = useState<Destino | null>(null);

  useEffect(() => {
    let ativo = true;
    lerToken()
      .then((token) => ativo && setDestino(token ? '/(tabs)' : '/login'))
      .catch(() => ativo && setDestino('/login'));
    return () => {
      ativo = false;
    };
  }, []);

  if (!destino) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return <Redirect href={destino} />;
}