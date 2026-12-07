import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Header } from '@/components/Header';
import { colors } from '@/constants/colors';
import { fontSizes, fontWeights, mathFontFamily } from '@/constants/typography';
import {
  buscarSolucao,
  definirSalva,
  type OperacaoCalculo,
  type SolucaoDetalhe,
} from '@/services/calculadora';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const ROTULOS: Record<OperacaoCalculo, string> = {
  derivada: 'Derivada',
  integral: 'Integral',
  limite: 'Limite',
  algebra: 'Álgebra',
};

const OBJETIVOS: Record<OperacaoCalculo, string> = {
  derivada: 'Derivada em relação a x',
  integral: 'Primitiva em relação a x',
  limite: 'Limite da expressão no ponto informado',
  algebra: 'Forma simplificada da expressão',
};

// Converte a notação do SymPy para uma forma mais legível
const formatar = (texto: string) =>
  texto.replace(/\*\*/g, '^').replace(/\*/g, '·');

export default function SolucaoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [solucao, setSolucao] = useState<SolucaoDetalhe | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    let ativo = true;
    buscarSolucao(Number(id))
      .then((dados) => ativo && setSolucao(dados))
      .catch(() => ativo && Alert.alert('Erro', 'Não foi possível carregar a solução'))
      .finally(() => ativo && setCarregando(false));
    return () => {
      ativo = false;
    };
  }, [id]);

  const alternarSalva = async () => {
    if (!solucao) return;
    setSalvando(true);
    try {
      const { salva } = await definirSalva(solucao.id, !solucao.salva);
      setSolucao({ ...solucao, salva });
    } catch {
      Alert.alert('Erro', 'Não foi possível atualizar o histórico');
    } finally {
      setSalvando(false);
    }
  };

  if (carregando) {
    return (
      <View style={[styles.container, { justifyContent: 'center' }]}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (!solucao) {
    return (
      <View style={styles.container}>
        <Header title="Solução" showBack />
        <Text style={styles.semDados}>Solução não encontrada.</Text>
      </View>
    );
  }

  const { resultado } = solucao;
  const temPassos = resultado.passos.length > 0;

  return (
    <View style={styles.container}>
      <Header
        title="Solução Passo a Passo"
        showBack
        rightIcon="bookmark"
        isBookmarked={solucao.salva}
        onRightPress={alternarSalva}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Card de contexto: operação e expressão original */}
        <Card style={styles.contextCard}>
          <View style={styles.badgeRow}>
            <Badge label={ROTULOS[solucao.operacao]} variant="primary" />
            <Text style={styles.contextSubject}>
              {solucao.operacao === 'algebra' ? 'Álgebra' : 'Cálculo'}
            </Text>
          </View>

          <Text style={styles.contextFormula}>{formatar(solucao.expressao)}</Text>
          <Text style={styles.contextObjective}>{OBJETIVOS[solucao.operacao]}</Text>
        </Card>

        <Text style={styles.timelineHeader}>
          {temPassos ? 'ETAPAS DA RESOLUÇÃO' : 'RESULTADO'}
        </Text>

        <View style={styles.timelineList}>
          {temPassos ? (
            resultado.passos.map((passo, index) => (
              <View key={index} style={styles.stepRow}>
                <View style={styles.stepIndicatorCol}>
                  <View style={styles.stepBadgeCircle}>
                    <Text style={styles.stepBadgeNumber}>{index + 1}</Text>
                  </View>
                  {index < resultado.passos.length - 1 && (
                    <View style={styles.stepTimelineLine} />
                  )}
                </View>

                <Card style={styles.stepCard}>
                  <Text style={styles.stepTitle}>{passo.titulo}</Text>
                  <View style={styles.formulaBox}>
                    <Text style={styles.formulaText}>{formatar(passo.expressao)}</Text>
                  </View>
                  <Text style={styles.explanationText}>{passo.explicacao}</Text>
                </Card>
              </View>
            ))
          ) : (
            <View style={styles.stepRow}>
              <View style={styles.stepIndicatorCol}>
                <View style={styles.stepBadgeCircle}>
                  <Ionicons name="checkmark" size={14} color={colors.primary} />
                </View>
              </View>

              <Card style={styles.stepCard}>
                <View style={styles.formulaBox}>
                  <Text style={styles.formulaText}>
                    {formatar(resultado.resultadoTexto)}
                  </Text>
                </View>
              </Card>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Barra inferior: a ação de salvar entra na próxima etapa */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomBarButton}>
          <Button
            title={solucao.salva ? 'Salvo no Histórico' : 'Salvar Histórico'}
            variant={solucao.salva ? 'cyan' : 'dark'}
            size="md"
            loading={salvando}
            onPress={alternarSalva}
          />
        </View>
        <View style={styles.bottomBarButton}>
          <Button
            title="Nova Operação"
            variant="cyan"
            size="md"
            onPress={() => router.back()}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
  },
  semDados: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  contextCard: {
    padding: 18,
    marginBottom: 20,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  contextSubject: {
    color: colors.textSecondary,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.medium,
  },
  contextFormula: {
    fontFamily: mathFontFamily,
    fontSize: fontSizes.xxl,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
    marginBottom: 6,
  },
  contextObjective: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
  },
  timelineHeader: {
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.semibold,
    color: colors.textMuted,
    letterSpacing: 0.8,
    marginBottom: 16,
  },
  timelineList: {
    gap: 16,
  },
  stepTitle: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
    color: colors.textPrimary,
    marginBottom: 10,
  },
  stepRow: {
    flexDirection: 'row',
  },
  stepIndicatorCol: {
    alignItems: 'center',
    width: 32,
    marginRight: 10,
  },
  stepBadgeCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primaryMuted,
    borderWidth: 1.5,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepBadgeNumber: {
    color: colors.primary,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
  },
  stepTimelineLine: {
    flex: 1,
    width: 2,
    backgroundColor: colors.border,
    marginVertical: 4,
  },
  stepCard: {
    flex: 1,
    padding: 16,
    marginBottom: 8,
  },
  formulaBox: {
    backgroundColor: colors.backgroundDark,
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  formulaText: {
    fontFamily: mathFontFamily,
    fontSize: fontSizes.md,
    color: colors.primary,
    fontWeight: fontWeights.semibold,
    lineHeight: 22,
  },
  explanationText: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  bottomBar: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: colors.tabBar.background,
    borderTopWidth: 1,
    borderTopColor: colors.tabBar.border,
  },
  bottomBarButton: {
    flex: 1,
  },
});