import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/colors';
import { Header } from '@/components/Header';
import { Button } from '@/components/Button';
import { fontSizes, fontWeights, mathFontFamily } from '@/constants/typography';

const operationTypes = ['Derivada', 'Integral', 'Limite', 'Álgebra'];

export default function CalculadoraScreen() {
  const [expression, setExpression] = useState('sin(x) / x');
  const [selectedOp, setSelectedOp] = useState('Limite');
  const [activeKeyboardTab, setActiveKeyboardTab] = useState(3); // 3 = lim dx ∫ Σ ∞

  const keyboardKeys = [
    ['lim', 'd/dx', '∫', 'Σ'],
    ['dy/dx', '∞', 'dx', 'dy'],
    ["y'", 'an', 'x', '^'],
    ['(', ')', ',', '='],
  ];

  const handleKeyPress = (key: string) => {
    setExpression((prev) => prev + key);
  };

  const handleClear = () => {
    setExpression('');
  };

  return (
    <View style={styles.container}>
      <Header title="Calculadora" rightIcon="more" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Visor de Expressão Matemática */}
        <View style={styles.expressionBox}>
          <Text style={styles.expressionText}>{expression || '0'}</Text>
          {expression.length > 0 && (
            <TouchableOpacity onPress={handleClear} style={styles.clearButton}>
              <Ionicons name="close-circle" size={20} color={colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        {/* Tipo de Operação */}
        <Text style={styles.sectionLabel}>TIPO DE OPERAÇÃO</Text>
        <View style={styles.operationsRow}>
          {operationTypes.map((op) => {
            const isSelected = selectedOp === op;
            return (
              <TouchableOpacity
                key={op}
                style={[
                  styles.operationButton,
                  isSelected && styles.operationButtonSelected,
                ]}
                onPress={() => setSelectedOp(op)}
                activeOpacity={0.8}
              >
                <Text
                  style={[
                    styles.operationButtonText,
                    isSelected && styles.operationButtonTextSelected,
                  ]}
                >
                  {op}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Sub-painel condicional de Limite */}
        {selectedOp === 'Limite' && (
          <View style={styles.limitParamRow}>
            <View style={styles.limitChip}>
              <Text style={styles.limitChipText}>x → 0</Text>
            </View>
            <View style={styles.limitChip}>
              <Text style={styles.limitChipText}>∞</Text>
            </View>
            <View style={styles.limitSignToggle}>
              <Text style={styles.limitSignText}>±</Text>
            </View>
          </View>
        )}

        <Text style={styles.statusDescription}>
          • Limite quando x → 0 — resolução analítica disponível
        </Text>

        {/* Botão de Ação: Mostrar Solução */}
        <Button
          title="Mostrar Solução  →"
          variant="primary"
          size="lg"
          onPress={() => {}}
          style={styles.solveButton}
        />

        {/* Teclado Especializado de Matemática */}
        <View style={styles.keyboardContainer}>
          {/* Abas Superiores do Teclado */}
          <View style={styles.keyboardTabsRow}>
            <TouchableOpacity
              style={[
                styles.keyboardTab,
                activeKeyboardTab === 0 && styles.keyboardTabActive,
              ]}
              onPress={() => setActiveKeyboardTab(0)}
            >
              <Text
                style={[
                  styles.keyboardTabText,
                  activeKeyboardTab === 0 && styles.keyboardTabTextActive,
                ]}
              >
                + −{'\n'}× ÷
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.keyboardTab,
                activeKeyboardTab === 1 && styles.keyboardTabActive,
              ]}
              onPress={() => setActiveKeyboardTab(1)}
            >
              <Text
                style={[
                  styles.keyboardTabText,
                  activeKeyboardTab === 1 && styles.keyboardTabTextActive,
                ]}
              >
                f(x) e{'\n'}log ln
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.keyboardTab,
                activeKeyboardTab === 2 && styles.keyboardTabActive,
              ]}
              onPress={() => setActiveKeyboardTab(2)}
            >
              <Text
                style={[
                  styles.keyboardTabText,
                  activeKeyboardTab === 2 && styles.keyboardTabTextActive,
                ]}
              >
                sin cos{'\n'}tan cot
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.keyboardTab,
                activeKeyboardTab === 3 && styles.keyboardTabActive,
              ]}
              onPress={() => setActiveKeyboardTab(3)}
            >
              <Text
                style={[
                  styles.keyboardTabText,
                  activeKeyboardTab === 3 && styles.keyboardTabTextActive,
                ]}
              >
                lim dx{'\n'}∫ Σ ∞
              </Text>
            </TouchableOpacity>
          </View>

          {/* Grade de Teclas Matemáticas */}
          <View style={styles.keysGrid}>
            {keyboardKeys.map((row, rowIndex) => (
              <View key={rowIndex} style={styles.keysRow}>
                {row.map((k) => (
                  <TouchableOpacity
                    key={k}
                    style={styles.keyButton}
                    onPress={() => handleKeyPress(k)}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.keyText}>{k}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </View>
        </View>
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
    paddingBottom: 24,
  },
  expressionBox: {
    backgroundColor: colors.backgroundCard,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  expressionText: {
    fontFamily: mathFontFamily,
    fontSize: fontSizes.xxl,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
  },
  clearButton: {
    padding: 4,
  },
  sectionLabel: {
    fontSize: fontSizes.xs,
    color: colors.textMuted,
    fontWeight: fontWeights.semibold,
    letterSpacing: 0.8,
    marginBottom: 10,
  },
  operationsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  operationButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: colors.backgroundCard,
    borderWidth: 1,
    borderColor: colors.border,
  },
  operationButtonSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryMuted,
  },
  operationButtonText: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    fontWeight: fontWeights.medium,
  },
  operationButtonTextSelected: {
    color: colors.primary,
    fontWeight: fontWeights.bold,
  },
  limitParamRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  limitChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: colors.backgroundCard,
    borderWidth: 1,
    borderColor: colors.border,
  },
  limitChipText: {
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
  },
  limitSignToggle: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: colors.primaryMuted,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  limitSignText: {
    color: colors.primary,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold,
  },
  statusDescription: {
    fontSize: fontSizes.xs,
    color: colors.primaryLight,
    marginBottom: 20,
  },
  solveButton: {
    marginBottom: 20,
  },
  keyboardContainer: {
    backgroundColor: colors.backgroundCard,
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  keyboardTabsRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 12,
  },
  keyboardTab: {
    flex: 1,
    paddingVertical: 6,
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: colors.backgroundDark,
    borderWidth: 1,
    borderColor: colors.border,
  },
  keyboardTabActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  keyboardTabText: {
    fontSize: 10,
    color: colors.textSecondary,
    textAlign: 'center',
    fontWeight: fontWeights.medium,
  },
  keyboardTabTextActive: {
    color: colors.backgroundDark,
    fontWeight: fontWeights.bold,
  },
  keysGrid: {
    gap: 8,
  },
  keysRow: {
    flexDirection: 'row',
    gap: 8,
  },
  keyButton: {
    flex: 1,
    height: 44,
    backgroundColor: colors.backgroundDark,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  keyText: {
    fontFamily: mathFontFamily,
    fontSize: fontSizes.md,
    fontWeight: fontWeights.semibold,
    color: colors.primary,
  },
});
