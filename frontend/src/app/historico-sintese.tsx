import { Card } from '@/components/Card';
import { Header } from '@/components/Header';
import { colors } from '@/constants/colors';
import { fontSizes, fontWeights } from '@/constants/typography';
import { listarSinteses, type ItemSintese } from '@/services/estudo';
import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const ROTULO_MODO = {
  rapido: 'Resumo Rápido',
  aprofundado: 'Pesquisa Aprofundada',
} as const;

const formatarData = (iso: string) => {
  const d = new Date(iso);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
};

export default function HistoricoSinteseScreen() {
  const [itens, setItens] = useState<ItemSintese[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let ativo = true;
      setCarregando(true);
      setErro(false);

      listarSinteses()
        .then((dados) => {
          if (ativo) setItens(dados);
        })
        .catch(() => {
          if (ativo) {
            setItens([]);
            setErro(true);
          }
        })
        .finally(() => {
          if (ativo) setCarregando(false);
        });

      return () => {
        ativo = false;
      };
    }, []),
  );

  return (
    <View style={styles.container}>
      <Header title="Histórico de Sínteses" showBack />

      <ScrollView contentContainerStyle={styles.conteudo} showsVerticalScrollIndicator={false}>
        {carregando && <ActivityIndicator color={colors.primary} style={{ marginTop: 24 }} />}

        {!carregando && erro && (
          <Text style={styles.vazio}>Não foi possível carregar o histórico.</Text>
        )}

        {!carregando && !erro && itens.length === 0 && (
          <Text style={styles.vazio}>
            Nenhuma síntese gerada ainda. Use a tela de Estudar para criar a primeira.
          </Text>
        )}

        {itens.map((item) => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.8}
            onPress={() => router.push({ pathname: '/sintese/[id]', params: { id: String(item.id) } } as never)}
          >
            <Card style={styles.item}>
              <View style={styles.topo}>
                <Text style={styles.materia}>{item.materia ?? 'Geral'}</Text>
                <Text style={styles.data}>{formatarData(item.criado_em)}</Text>
              </View>

              <Text style={styles.titulo} numberOfLines={2}>
                {item.titulo ?? item.entrada}
              </Text>
              <Text style={styles.entrada} numberOfLines={2}>
                {item.entrada}
              </Text>

              <View style={styles.rodape}>
                <Text style={styles.modo}>{ROTULO_MODO[item.modo]}</Text>
                <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
              </View>
            </Card>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  conteudo: { paddingHorizontal: 20, paddingBottom: 28, gap: 12 },
  vazio: {
    color: colors.textSecondary,
    fontSize: fontSizes.sm,
    lineHeight: 20,
    marginTop: 24,
    textAlign: 'center',
  },
  item: { padding: 16 },
  topo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  materia: { color: colors.primary, fontSize: fontSizes.xs, fontWeight: fontWeights.bold },
  data: { color: colors.textMuted, fontSize: fontSizes.xs },
  titulo: {
    color: colors.textPrimary,
    fontSize: fontSizes.md,
    fontWeight: fontWeights.semibold,
    marginBottom: 4,
  },
  entrada: { color: colors.textSecondary, fontSize: fontSizes.sm, lineHeight: 18 },
  rodape: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  modo: { color: colors.textMuted, fontSize: fontSizes.xs },
});