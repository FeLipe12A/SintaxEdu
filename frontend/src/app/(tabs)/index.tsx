import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Header } from '@/components/Header';
import { Heading } from '@/components/Typography';
import { colors } from '@/constants/colors';
import { fontSizes, fontWeights } from '@/constants/typography';
import { buscarMaterias, type Materia } from '@/services/materias';
import { buscarContinuar, type TopicoEmAndamento } from '@/services/topicos';
import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function InicioScreen() {
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [continuar, setContinuar] = useState<TopicoEmAndamento | null>(null);

  useFocusEffect(
    useCallback(() => {
      let ativo = true;

      buscarMaterias()
        .then((dados) => ativo && setMaterias(dados))
        .catch(() => ativo && setMaterias([]))
        .finally(() => ativo && setCarregando(false));

      buscarContinuar()
        .then((dados) => ativo && setContinuar(dados))
        .catch(() => ativo && setContinuar(null));

      return () => {
        ativo = false;
      };
    }, []),
  );

  const materiaAtual = continuar ? materias.find((m) => m.id === continuar.materia_id) : undefined;
  const progressoContinuar = materiaAtual && materiaAtual.total > 0 ? materiaAtual.concluidos / materiaAtual.total : 0;

  return (
    <View style={styles.container}>
      <Header isBrand />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Botões de Ação Rápida no Topo */}
        <View style={styles.quickActionsRow}>
          <TouchableOpacity
            style={styles.quickActionCard}
            activeOpacity={0.8}
            onPress={() => router.push('/(tabs)/estudo')}
          >
            <View style={[styles.quickActionIconBox, { backgroundColor: colors.secondaryMuted }]}>
              <Ionicons name="sparkles" size={18} color={colors.secondary} />
            </View>
            <View style={styles.quickActionTexts}>
              <Text style={styles.quickActionTitle}>Nova Síntese</Text>
              <Text style={styles.quickActionSubtitle}>IA</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionCard}
            activeOpacity={0.8}
            onPress={() => router.push('/(tabs)/calculadora')}
          >
            <View style={[styles.quickActionIconBox, { backgroundColor: colors.primaryMuted }]}>
              <Text style={[styles.mathIconText, { color: colors.primary }]}>f</Text>
            </View>
            <View style={styles.quickActionTexts}>
              <Text style={styles.quickActionTitle}>Resolver</Text>
              <Text style={styles.quickActionSubtitle}>Cálculo</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Seção de Disciplinas */}
        <View style={styles.sectionHeader}>
          <Heading level={2}>Disciplinas</Heading>
          <TouchableOpacity activeOpacity={0.7} style={styles.seeAllButton}>
            <Text style={styles.seeAllText}>Ver todas</Text>
            <Ionicons name="chevron-forward" size={14} color={colors.primary} />
          </TouchableOpacity>
        </View>

        <View style={styles.disciplinesGrid}>
          {carregando && <Text style={styles.remainingBadge}>Carregando...</Text>}

          {!carregando && materias.length === 0 && (
            <Text style={styles.remainingBadge}>Nenhuma disciplina encontrada</Text>
          )}

          {materias.map((item) => {
            const cor = item.cor ?? colors.primary;
            const restantes = item.total - item.concluidos;
            const progresso = item.total > 0 ? item.concluidos / item.total : 0;

            return (
              <Card
                key={item.id}
                style={styles.disciplineCard}
                onPress={() => router.push('/(tabs)/estudo')}
              >
                <View style={styles.disciplineCardTop}>
                  <View style={[styles.disciplineIconCircle, { backgroundColor: `${cor}20` }]}>
                    <Text style={[styles.disciplineIconText, { color: cor }]}>
                      {item.nome.charAt(0)}
                    </Text>
                  </View>
                  <Text style={styles.remainingBadge}>{restantes} restantes</Text>
                </View>

                <Text style={styles.disciplineName}>{item.nome}</Text>

                <View style={styles.progressBarBackground}>
                  <View
                    style={[
                      styles.progressBarFill,
                      { width: `${progresso * 100}%`, backgroundColor: cor },
                    ]}
                  />
                </View>
              </Card>
            );
          })}
        </View>

        {/* Seção Continuar Estudando */}
        <Heading level={2} style={styles.continueSectionTitle}>
          Continuar Estudando
        </Heading>

        {continuar ? (
          <Card style={styles.continueCard}>
            <View style={styles.continueTagRow}>
              <Text style={styles.continueTag}>
                {continuar.materia.toUpperCase()} · ÚLTIMA LEITURA
              </Text>
            </View>

            <Text style={styles.continueTopicTitle}>{continuar.titulo}</Text>
            <Text style={styles.continueSubtitle}>
              {materiaAtual
                ? `${materiaAtual.concluidos} de ${materiaAtual.total} tópicos concluídos`
                : continuar.materia}
              {continuar.tempo_leitura_min
                ? ` · ${continuar.tempo_leitura_min} min de leitura`
                : ''}
            </Text>

            {/* A barra mostra o progresso da disciplina, não do tópico */}
            <View style={styles.progressBarBackground}>
              <View
                style={[
                  styles.progressBarFill,
                  { width: `${progressoContinuar * 100}%`, backgroundColor: colors.primary },
                ]}
              />
            </View>

            <Button
              title="Continuar"
              variant="primary"
              size="md"
              icon={<Ionicons name="play" size={16} color="#FFFFFF" />}
              onPress={() =>
                router.push({ pathname: '/topico/[id]', params: { id: String(continuar.id) } })
              }
              style={styles.continueButton}
            />
          </Card>
        ) : (
          <Card style={styles.continueCard}>
            <Text style={styles.continueSubtitle}>
              Nenhum tópico em andamento. Abra uma disciplina para começar.
            </Text>
          </Card>
        )}
      </ScrollView>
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
    paddingBottom: 28,
  },
  quickActionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  quickActionCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundCard,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  quickActionIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  mathIconText: {
    fontSize: 18,
    fontWeight: '700',
    fontStyle: 'italic',
  },
  quickActionTexts: {
    flex: 1,
  },
  quickActionTitle: {
    color: colors.textPrimary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
  },
  quickActionSubtitle: {
    color: colors.textSecondary,
    fontSize: fontSizes.xs,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  seeAllText: {
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.medium,
  },
  disciplinesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  disciplineCard: {
    width: '48%',
    padding: 14,
  },
  disciplineCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  disciplineIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disciplineIconText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  remainingBadge: {
    fontSize: 11,
    color: colors.textMuted,
  },
  disciplineName: {
    color: colors.textPrimary,
    fontSize: fontSizes.md,
    fontWeight: fontWeights.semibold,
    marginBottom: 12,
  },
  progressBarBackground: {
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 2,
  },
  continueSectionTitle: {
    marginBottom: 12,
  },
  continueCard: {
    padding: 18,
  },
  continueTagRow: {
    marginBottom: 6,
  },
  continueTag: {
    color: colors.primary,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  continueTopicTitle: {
    color: colors.textPrimary,
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.bold,
    marginBottom: 4,
  },
  continueSubtitle: {
    color: colors.textSecondary,
    fontSize: fontSizes.sm,
    marginBottom: 14,
  },
  continueButton: {
    marginTop: 16,
  },
});
