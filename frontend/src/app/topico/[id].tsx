import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Header } from '@/components/Header';
import { colors } from '@/constants/colors';
import { fontSizes, fontWeights, mathFontFamily } from '@/constants/typography';
import { buscarTopico, marcarConcluido, type Topico } from '@/services/topicos';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator, Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function TopicoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [topico, setTopico] = useState<Topico | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    let ativo = true;
    buscarTopico(Number(id))
      .then((dados) => ativo && setTopico(dados))
      .catch(() => ativo && Alert.alert('Erro', 'Não foi possível carregar o tópico'))
      .finally(() => ativo && setCarregando(false));
    return () => {
      ativo = false;
    };
  }, [id]);

  const handleConcluir = async () => {
    if (!topico) return;
    setSalvando(true);
    try {
      const novo = !topico.concluido;
      await marcarConcluido(topico.id, novo);
      setTopico({ ...topico, concluido: novo });
    } catch {
      Alert.alert('Erro', 'Não foi possível salvar o progresso');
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

  if (!topico) {
    return (
      <View style={styles.container}>
        <Header title="Tópico" showBack />
        <Text style={styles.paragraph}>Tópico não encontrado.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header
        title={topico.titulo}
        showBack
        rightIcon="bookmark"
        isBookmarked={isBookmarked}
        onRightPress={() => setIsBookmarked(!isBookmarked)}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Metadados / Badges */}
        <View style={styles.badgesRow}>
          <Badge label={topico.nivel || "Médio"} variant="warning" />
          <View style={styles.readingTimeRow}>
            <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
            <Text style={styles.readingTimeText}>{topico.tempo_leitura_min} min de leitura</Text>
          </View>
        </View>

        {/* Título Principal */}
        <Text style={styles.topicTitle}>{topico.titulo}</Text>

        {/* Contextualização Teórica */}
        <Text style={styles.paragraph}>
          {topico.conteudo.contextualizacao}
        </Text>

        {/* Definição Formal */}
        <Text style={styles.sectionHeading}>Definição formal</Text>
        <Text style={styles.paragraph}>
          {topico.conteudo.definicaoFormal}
        </Text>

        {/* Card do Teorema */}
        <View style={styles.theoremBox}>
          <Text style={styles.theoremLabel}>TEOREMA</Text>
          <Text style={styles.theoremFormula}>
            {topico.conteudo.teorema.formula}
          </Text>
          <Text style={styles.theoremSubFormula}>
            {topico.conteudo.teorema.formulaComposta}
          </Text>
        </View>

        {/* Passos Práticos */}
        <Text style={styles.sectionHeading}>Passos para aplicar</Text>

        <View style={styles.stepsList}>
          {topico.conteudo.passos.map((passo, index) => (
            <View key={index} style={styles.stepItem}>
              <View style={styles.stepNumberBadge}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.stepItemText}>{passo}</Text>
            </View>
          ))}
        </View>

        {/* Exemplo Resolvido */}
        <View style={styles.exampleCard}>
          <Text style={styles.exampleText}>
            {topico.conteudo.exemplo}
          </Text>
        </View>
      </ScrollView>

      {/* Botão de Conclusão na Base */}
      <View style={styles.bottomBar}>
        <Button
          title={topico.concluido ? 'Concluído' : 'Marcar como Concluído'}
          variant={topico.concluido ? 'dark' : 'primary'}
          size="lg"
          loading={salvando}
          icon={
            <Ionicons
              name={topico.concluido ? 'checkmark-circle' : 'checkmark'}
              size={18}
              color={topico.concluido ? colors.accentGreen : '#FFFFFF'}
            />
          }
          onPress={handleConcluir}
        />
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
  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  readingTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  readingTimeText: {
    fontSize: fontSizes.xs,
    color: colors.textSecondary,
    fontWeight: fontWeights.medium,
  },
  topicTitle: {
    fontSize: fontSizes.display,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
    marginBottom: 12,
  },
  paragraph: {
    fontSize: fontSizes.md,
    color: colors.textSecondary,
    lineHeight: 24,
    marginBottom: 16,
  },
  sectionHeading: {
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.bold,
    color: colors.primary,
    marginTop: 8,
    marginBottom: 8,
  },
  theoremBox: {
    backgroundColor: colors.backgroundCard,
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    marginVertical: 14,
  },
  theoremLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 1,
    marginBottom: 8,
  },
  theoremFormula: {
    fontFamily: mathFontFamily,
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.bold,
    color: colors.primary,
    marginBottom: 4,
  },
  theoremSubFormula: {
    fontFamily: mathFontFamily,
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
  },
  stepsList: {
    gap: 12,
    marginVertical: 12,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  stepNumberBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.primaryMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  stepNumberText: {
    color: colors.primary,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
  },
  stepItemText: {
    flex: 1,
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  exampleCard: {
    backgroundColor: colors.backgroundCard,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: 8,
    marginBottom: 16,
  },
  exampleText: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  mathHighlight: {
    color: colors.primary,
    fontFamily: mathFontFamily,
    fontWeight: fontWeights.semibold,
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    backgroundColor: colors.tabBar.background,
    borderTopWidth: 1,
    borderTopColor: colors.tabBar.border,
  },
});
