import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/colors';
import { Header } from '@/components/Header';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { fontSizes, fontWeights, mathFontFamily } from '@/constants/typography';

export default function TopicoScreen() {
  const [concluido, setConcluido] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);

  return (
    <View style={styles.container}>
      <Header
        title="Regra da Cadeia"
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
          <Badge label="Médio" variant="warning" />
          <View style={styles.readingTimeRow}>
            <Ionicons name="time-outline" size={14} color={colors.textSecondary} />
            <Text style={styles.readingTimeText}>8 min de leitura</Text>
          </View>
        </View>

        {/* Título Principal */}
        <Text style={styles.topicTitle}>Regra da Cadeia</Text>

        {/* Contextualização Teórica */}
        <Text style={styles.paragraph}>
          A regra da cadeia é uma das ferramentas mais importantes do cálculo
          diferencial. Ela permite derivar funções compostas — funções que estão
          “dentro” de outras funções.
        </Text>

        {/* Definição Formal */}
        <Text style={styles.sectionHeading}>Definição formal</Text>
        <Text style={styles.paragraph}>
          Se y = f(g(x)), então a derivada de y em relação a x é o produto das
          derivadas externa e interna.
        </Text>

        {/* Card do Teorema */}
        <View style={styles.theoremBox}>
          <Text style={styles.theoremLabel}>TEOREMA</Text>
          <Text style={styles.theoremFormula}>
            {"dy/dx = f'(g(x)) · g'(x)"}
          </Text>
          <Text style={styles.theoremSubFormula}>
            {"(f ∘ g)'(x) = f'(g(x)) · g'(x)"}
          </Text>
        </View>

        {/* Passos Práticos */}
        <Text style={styles.sectionHeading}>Passos para aplicar</Text>

        <View style={styles.stepsList}>
          <View style={styles.stepItem}>
            <View style={styles.stepNumberBadge}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <Text style={styles.stepItemText}>
              Identifique a função externa e a função interna.
            </Text>
          </View>

          <View style={styles.stepItem}>
            <View style={styles.stepNumberBadge}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <Text style={styles.stepItemText}>
              Derive a função externa mantendo a interna intacta.
            </Text>
          </View>

          <View style={styles.stepItem}>
            <View style={styles.stepNumberBadge}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <Text style={styles.stepItemText}>
              Multiplique pela derivada da função interna.
            </Text>
          </View>
        </View>

        {/* Exemplo Resolvido */}
        <View style={styles.exampleCard}>
          <Text style={styles.exampleText}>
            Por exemplo, para y = sin(x²), temos a derivada externa cos(x²)
            multiplicada pela derivada interna 2x, resultando em{' '}
            <Text style={styles.mathHighlight}>2x · cos(x²)</Text>.
          </Text>
        </View>
      </ScrollView>

      {/* Botão de Conclusão na Base */}
      <View style={styles.bottomBar}>
        <Button
          title={concluido ? 'Concluído' : 'Marcar como Concluído'}
          variant={concluido ? 'dark' : 'primary'}
          size="lg"
          icon={
            <Ionicons
              name={concluido ? 'checkmark-circle' : 'checkmark'}
              size={18}
              color={concluido ? colors.accentGreen : '#FFFFFF'}
            />
          }
          onPress={() => setConcluido(!concluido)}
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
