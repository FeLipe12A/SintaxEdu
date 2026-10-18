import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Text,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/colors';
import { Header } from '@/components/Header';
import { Heading } from '@/components/Typography';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { fontSizes, fontWeights } from '@/constants/typography';

interface DisciplineItem {
  id: string;
  name: string;
  icon: string;
  remaining: string;
  progress: number;
  color: string;
}

const disciplines: DisciplineItem[] = [
  {
    id: 'calculo-1',
    name: 'Cálculo I',
    icon: '∫',
    remaining: '4 restantes',
    progress: 0.65,
    color: colors.disciplines.calculo,
  },
  {
    id: 'algebra-linear',
    name: 'Álgebra Linear',
    icon: 'Σ',
    remaining: '7 restantes',
    progress: 0.3,
    color: colors.disciplines.algebra,
  },
  {
    id: 'fisica-1',
    name: 'Física I',
    icon: '⚡',
    remaining: '3 restantes',
    progress: 0.8,
    color: colors.disciplines.fisica,
  },
  {
    id: 'biologia',
    name: 'Biologia',
    icon: '🧬',
    remaining: '9 restantes',
    progress: 0.2,
    color: colors.disciplines.biologia,
  },
];

export default function InicioScreen() {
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
          {disciplines.map((item) => (
            <Card
              key={item.id}
              style={styles.disciplineCard}
              onPress={() => router.push('/(tabs)/estudo')}
            >
              <View style={styles.disciplineCardTop}>
                <View
                  style={[
                    styles.disciplineIconCircle,
                    { backgroundColor: `${item.color}20` },
                  ]}
                >
                  <Text style={[styles.disciplineIconText, { color: item.color }]}>
                    {item.icon}
                  </Text>
                </View>
                <Text style={styles.remainingBadge}>{item.remaining}</Text>
              </View>

              <Text style={styles.disciplineName}>{item.name}</Text>

              {/* Barra de Progresso */}
              <View style={styles.progressBarBackground}>
                <View
                  style={[
                    styles.progressBarFill,
                    { width: `${item.progress * 100}%`, backgroundColor: item.color },
                  ]}
                />
              </View>
            </Card>
          ))}
        </View>

        {/* Seção Continuar Estudando */}
        <Heading level={2} style={styles.continueSectionTitle}>
          Continuar Estudando
        </Heading>

        <Card style={styles.continueCard}>
          <View style={styles.continueTagRow}>
            <Text style={styles.continueTag}>CÁLCULO I · ÚLTIMO ACESSO</Text>
          </View>

          <Text style={styles.continueTopicTitle}>Derivadas: Regra da Cadeia</Text>
          <Text style={styles.continueSubtitle}>
            Você parou na seção 3 de 5 · resta 4 min
          </Text>

          {/* Barra de Progresso do Tópico */}
          <View style={styles.progressBarBackground}>
            <View
              style={[
                styles.progressBarFill,
                { width: '60%', backgroundColor: colors.primary },
              ]}
            />
          </View>

          {/* Botão Continuar */}
          <Button
            title="Continuar"
            variant="primary"
            size="md"
            icon={<Ionicons name="play" size={16} color="#FFFFFF" />}
            onPress={() => router.push('/(tabs)/estudo')}
            style={styles.continueButton}
          />
        </Card>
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
