import { Card } from '@/components/Card';
import { Header } from '@/components/Header';
import { SinteseCard } from '@/components/SinteseCard';
import { colors } from '@/constants/colors';
import { fontSizes, fontWeights } from '@/constants/typography';
import { buscarSintese, type SinteseDetalhe } from '@/services/estudo';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

const ROTULO_MODO = {
  rapido: 'Resumo Rápido',
  aprofundado: 'Pesquisa Aprofundada',
} as const;

export default function SinteseDetalheScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [sintese, setSintese] = useState<SinteseDetalhe | null>(null);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    let ativo = true;
    buscarSintese(Number(id))
      .then((dados) => {
        if (ativo) setSintese(dados);
      })
      .catch(() => {
        if (ativo) Alert.alert('Erro', 'Não foi possível carregar a síntese');
      })
      .finally(() => {
        if (ativo) setCarregando(false);
      });
    return () => {
      ativo = false;
    };
  }, [id]);

  if (carregando) {
    return (
      <View style={[styles.container, { justifyContent: 'center' }]}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (!sintese) {
    return (
      <View style={styles.container}>
        <Header title="Síntese" showBack />
        <Text style={styles.semDados}>Síntese não encontrada.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Síntese" showBack />

      <ScrollView
        contentContainerStyle={styles.conteudo}
        showsVerticalScrollIndicator={false}
      >
        <Card style={styles.infoCard}>
          <View style={styles.infoTopo}>
            <Text style={styles.materia}>{sintese.materia ?? 'Geral'}</Text>
            <Text style={styles.modo}>{ROTULO_MODO[sintese.modo]}</Text>
          </View>
          <Text style={styles.rotuloEntrada}>TEMA ENVIADO</Text>
          <Text style={styles.entrada}>{sintese.entrada}</Text>
        </Card>

        <SinteseCard sintese={sintese} materia={sintese.materia} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  conteudo: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 28 },
  semDados: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  infoCard: { padding: 18, marginBottom: 4 },
  infoTopo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  materia: { color: colors.primary, fontSize: fontSizes.sm, fontWeight: fontWeights.bold },
  modo: { color: colors.textSecondary, fontSize: fontSizes.xs },
  rotuloEntrada: {
    color: colors.textMuted,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.semibold,
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  entrada: { color: colors.textPrimary, fontSize: fontSizes.md, lineHeight: 22 },
});