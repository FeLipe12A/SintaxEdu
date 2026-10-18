import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/colors';
import { Header } from '@/components/Header';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Badge } from '@/components/Badge';
import { fontSizes, fontWeights, mathFontFamily } from '@/constants/typography';

interface Step {
  id: number;
  title: string;
  formula: string;
  explanation: string;
  details?: string;
}

const stepsData: Step[] = [
  {
    id: 1,
    title: 'Passo 1: Identificação da Regra',
    formula: "(u · v)' = u'v + uv'",
    explanation:
      'Aplicamos a regra do produto porque a função é formada pela multiplicação de duas funções.',
    details:
      'A diferenciação de um produto requer a regra de Leibniz: derive o primeiro termo mantendo o segundo constante, e some com o primeiro termo mantendo a derivada do segundo.',
  },
  {
    id: 2,
    title: 'Passo 2: Identificação das Funções',
    formula: 'u = x²  →  u\' = 2x\nv = sin(x)  →  v\' = cos(x)',
    explanation:
      'Derivamos cada função separadamente antes de aplicá-las na fórmula estruturada.',
    details:
      'Utilizamos a regra da potência para derivar x² resultando em 2x, e a regra trigonométrica básica d/dx sin(x) = cos(x).',
  },
];

export default function SolucaoScreen() {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [expandedStep, setExpandedStep] = useState<number | null>(null);

  const toggleStepDetails = (stepId: number) => {
    setExpandedStep(expandedStep === stepId ? null : stepId);
  };

  return (
    <View style={styles.container}>
      <Header
        title="Solução Passo a Passo"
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
        {/* Card de Contexto Superior */}
        <Card style={styles.contextCard}>
          <View style={styles.badgeRow}>
            <Badge label="Derivada" variant="primary" />
            <Text style={styles.contextSubject}>Cálculo I</Text>
          </View>

          <Text style={styles.contextFormula}>f(x) = x² · sin(x)</Text>
          <Text style={styles.contextObjective}>
            Encontrar a derivada de primeira ordem {"f'(x)"}
          </Text>
        </Card>

        {/* Linha do Tempo de Resolução */}
        <Text style={styles.timelineHeader}>ETAPAS DA RESOLUÇÃO</Text>

        <View style={styles.timelineList}>
          {stepsData.map((step) => {
            const isExpanded = expandedStep === step.id;
            return (
              <View key={step.id} style={styles.stepRow}>
                {/* Indicador Numérico na Linha */}
                <View style={styles.stepIndicatorCol}>
                  <View style={styles.stepBadgeCircle}>
                    <Text style={styles.stepBadgeNumber}>{step.id}</Text>
                  </View>
                  <View style={styles.stepTimelineLine} />
                </View>

                {/* Card de Conteúdo do Passo */}
                <Card style={styles.stepCard}>
                  <Text style={styles.stepTitle}>{step.title}</Text>

                  <View style={styles.formulaBox}>
                    <Text style={styles.formulaText}>{step.formula}</Text>
                  </View>

                  <Text style={styles.explanationText}>{step.explanation}</Text>

                  {/* Atalho expansível "Por que este passo?" */}
                  <TouchableOpacity
                    style={styles.whyButton}
                    onPress={() => toggleStepDetails(step.id)}
                    activeOpacity={0.7}
                  >
                    <View style={styles.whyButtonLeft}>
                      <Ionicons
                        name="information-circle-outline"
                        size={16}
                        color={colors.primary}
                      />
                      <Text style={styles.whyButtonText}>
                        Por que este passo?
                      </Text>
                    </View>
                    <Ionicons
                      name={isExpanded ? 'chevron-up' : 'chevron-forward'}
                      size={14}
                      color={colors.primary}
                    />
                  </TouchableOpacity>

                  {isExpanded && step.details && (
                    <View style={styles.detailsBox}>
                      <Text style={styles.detailsText}>{step.details}</Text>
                    </View>
                  )}
                </Card>
              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* Barra Inferior com Ações */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomBarButton}>
          <Button
            title="Salvar Histórico"
            variant="dark"
            size="md"
            icon={<Ionicons name="bookmark-outline" size={16} color="#FFFFFF" />}
            onPress={() => {}}
          />
        </View>
        <View style={styles.bottomBarButton}>
          <Button
            title="Nova Operação"
            variant="cyan"
            size="md"
            icon={<Ionicons name="refresh-outline" size={16} color={colors.backgroundDark} />}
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
  stepTitle: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
    color: colors.textPrimary,
    marginBottom: 10,
  },
  formulaBox: {
    backgroundColor: colors.backgroundDark,
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 12,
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
    marginBottom: 12,
  },
  whyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  whyButtonLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  whyButtonText: {
    fontSize: fontSizes.xs,
    color: colors.primary,
    fontWeight: fontWeights.medium,
  },
  detailsBox: {
    backgroundColor: colors.backgroundDark,
    borderRadius: 8,
    padding: 10,
    marginTop: 8,
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
  },
  detailsText: {
    fontSize: fontSizes.xs,
    color: colors.textSecondary,
    lineHeight: 18,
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
