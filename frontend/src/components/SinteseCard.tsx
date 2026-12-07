import { colors } from '@/constants/colors';
import { fontSizes, fontWeights } from '@/constants/typography';
import type { SinteseConteudo } from '@/services/estudo';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card } from './Card';

interface SinteseCardProps {
  sintese: SinteseConteudo;
  children?: ReactNode;
}

export function SinteseCard({ sintese, children }: SinteseCardProps) {
  return (
    <Card style={styles.resultCard}>
      <Text style={styles.execSummaryTag}>RESUMO EXECUTIVO</Text>
      <Text style={styles.titulo}>{sintese.titulo}</Text>

      <View style={styles.bulletList}>
        {sintese.resumo_executivo.map((item, index) => (
          <View key={index} style={styles.bulletItem}>
            <View style={styles.bulletDot} />
            <Text style={styles.bulletText}>{item}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.subtitulo}>CONCEITOS-CHAVE</Text>
      <View style={styles.chipsRow}>
        {sintese.conceitos_chave.map((conceito, index) => (
          <View key={index} style={styles.chip}>
            <Text style={styles.chipText}>{conceito}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.subtitulo}>EXEMPLO PRÁTICO</Text>
      <View style={styles.exemploBox}>
        <Text style={styles.exemploText}>{sintese.exemplo_pratico}</Text>
      </View>

      {children}
    </Card>
  );
}

const styles = StyleSheet.create({
  resultCard: { padding: 18, marginTop: 8 },
  execSummaryTag: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  titulo: {
    color: colors.textPrimary,
    fontSize: fontSizes.lg,
    fontWeight: fontWeights.bold,
    marginBottom: 14,
  },
  bulletList: { gap: 12, marginBottom: 16 },
  bulletItem: { flexDirection: 'row', alignItems: 'flex-start' },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginTop: 8,
    marginRight: 10,
  },
  bulletText: { flex: 1, color: colors.textPrimary, fontSize: fontSizes.sm, lineHeight: 20 },
  subtitulo: {
    color: colors.textMuted,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.semibold,
    letterSpacing: 0.8,
    marginBottom: 8,
    marginTop: 4,
  },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: colors.backgroundDark,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipText: { color: colors.primary, fontSize: fontSizes.xs, fontWeight: fontWeights.medium },
  exemploBox: {
    backgroundColor: colors.backgroundDark,
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 16,
  },
  exemploText: { color: colors.textSecondary, fontSize: fontSizes.sm, lineHeight: 20 },
});