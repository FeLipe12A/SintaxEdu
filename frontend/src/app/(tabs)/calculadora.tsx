import { Button } from '@/components/Button';
import { Header } from '@/components/Header';
import { colors } from '@/constants/colors';
import { fontSizes, fontWeights, mathFontFamily } from '@/constants/typography';
import { OperacaoCalculo, resolverExpressao } from '@/services/calculadora';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const operationTypes = ['Derivada', 'Integral', 'Limite', 'Álgebra'];

type KeyboardTabKey = 0 | 1 | 2 | 3;

const keyboardData: Record<KeyboardTabKey, string[][]> = {
  0: [
    ['7', '8', '9', '÷'],
    ['4', '5', '6', '×'],
    ['1', '2', '3', '−'],
    ['0', '.', '=', '+'],
  ],
  1: [
    ['f(x)', 'e', 'log', 'ln'],
    ['x', '^', '(', ')'],
    ['eˣ', '10ˣ', '√', '|x|'],
    ['π', '!', ',', '='],
  ],
  2: [
    ['sin', 'cos', 'tan', 'cot'],
    ['arcsin', 'arccos', 'arctan', 'π'],
    ['sinh', 'cosh', 'tanh', '√'],
    ['x', '^', '(', ')'],
  ],
  3: [
    ['lim', 'd/dx', '∫', 'Σ'],
    ['dy/dx', '∞', 'dx', 'dy'],
    ["y'", 'an', 'x', '^'],
    ['(', ')', ',', '='],
  ],
};

export default function CalculadoraScreen() {
  const [expression, setExpression] = useState('sin(x) / x');
  const [selectedOp, setSelectedOp] = useState('Limite');
  const [resolvendo, setResolvendo] = useState(false);
  const [activeKeyboardTab, setActiveKeyboardTab] = useState<KeyboardTabKey>(3); // 3 = lim dx ∫ Σ ∞

  const handleKeyPress = (key: string) => {
    setExpression((prev) => prev + key);
  };

  const handleClear = () => {
    setExpression('');
  };

  const handleBackspace = () => {
    setExpression((prev) => (prev.length > 0 ? prev.slice(0, -1) : ''));
  };

  const handleShowSolution = async () => {
    setResolvendo(true);
    try {
      const operacao = selectedOp.toLowerCase() === 'álgebra' ? 'algebra' 
      : (selectedOp.toLowerCase() as OperacaoCalculo);
      const solucao = await resolverExpressao({ operacao, expressao: expression, ponto: operacao === 'limite' ? '0' : undefined });
      router.push({ pathname: '/solucao', params: { id: String(solucao.id) } });
    } catch (erro) {
      Alert.alert('Erro', erro instanceof Error ? erro.message : 'Falha ao resolver a expressão');
    } finally {
      setResolvendo(false);
    }
  };

  const currentKeys = keyboardData[activeKeyboardTab];

  return (
    <View style={styles.container}>
      <Header title="Calculadora" rightIcon="more" />

      {/* Área Superior Rolável / Conteúdo da Expressão e Parâmetros */}
      <ScrollView
        style={styles.topScroll}
        contentContainerStyle={styles.topScrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Visor de Expressão Matemática */}
        <View style={styles.expressionBox}>
          <View style={styles.expressionTextRow}>
            <Text style={styles.expressionText}>{expression || '0'}</Text>
            <View style={styles.cursorBlinker} />
          </View>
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

        {/* Sub-painel condicional de Parâmetros de Limite */}
        {selectedOp === 'Limite' && (
          <View style={styles.limitParamRow}>
            <View style={styles.limitChipsLeft}>
              <View style={styles.limitChip}>
                <Text style={styles.limitChipText}>x →</Text>
              </View>
              <View style={styles.limitChipActive}>
                <Text style={styles.limitChipTextActive}>0</Text>
              </View>
              <View style={styles.limitChip}>
                <Text style={styles.limitChipText}>∞</Text>
              </View>
              <View style={styles.limitChip}>
                <Text style={styles.limitChipText}>0</Text>
              </View>
            </View>

            <View style={styles.limitSignToggle}>
              <Text style={styles.limitSignText}>±</Text>
              <Text style={styles.limitSignTextSub}>+  -</Text>
            </View>
          </View>
        )}

        {/* Descrição do Status */}
        <Text style={styles.statusDescription}>
          • Limite quando x → 0 — resolução analítica disponível
        </Text>

        {/* Botão de Destaque: Mostrar Solução */}
        <Button
          title="Mostrar Solução  →"
          variant="primary"
          size="lg"
          onPress={handleShowSolution}
          loading={resolvendo}
          style={styles.solveButton}
        />
      </ScrollView>

      {/* Teclado Matemático Especializado Fixo na Base */}
      <View style={styles.fixedKeyboardContainer}>
        {/* Barra Superior de Utilitários do Teclado (<, >, Backspace) */}
        <View style={styles.keyboardTopUtilityRow}>
          <View style={styles.cursorArrowsRow}>
            <TouchableOpacity style={styles.utilityButton} activeOpacity={0.6}>
              <Ionicons name="chevron-back" size={16} color={colors.textSecondary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.utilityButton} activeOpacity={0.6}>
              <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.utilityButton}
            onPress={handleBackspace}
            activeOpacity={0.6}
          >
            <Ionicons name="backspace-outline" size={19} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Abas Superiores do Teclado */}
        <View style={styles.keyboardTabsRow}>
          <TouchableOpacity
            style={[
              styles.keyboardTab,
              activeKeyboardTab === 0 && styles.keyboardTabActive,
            ]}
            onPress={() => setActiveKeyboardTab(0)}
            activeOpacity={0.8}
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
            activeOpacity={0.8}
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
            activeOpacity={0.8}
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
            activeOpacity={0.8}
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

        {/* Grade 4x4 de Teclas Matemáticas */}
        <View style={styles.keysGrid}>
          {currentKeys.map((row, rowIndex) => (
            <View key={rowIndex} style={styles.keysRow}>
              {row.map((k) => (
                <TouchableOpacity
                  key={k}
                  style={styles.keyButton}
                  onPress={() => handleKeyPress(k)}
                  activeOpacity={0.65}
                >
                  <Text style={styles.keyText}>{k}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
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
  topScroll: {
    flex: 1,
  },
  topScrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  expressionBox: {
    backgroundColor: colors.backgroundCard,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  expressionTextRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  expressionText: {
    fontFamily: mathFontFamily,
    fontSize: fontSizes.xxl,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
  },
  cursorBlinker: {
    width: 2,
    height: 24,
    backgroundColor: colors.primary,
    marginLeft: 3,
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
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.backgroundCard,
    borderRadius: 12,
    padding: 8,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 12,
  },
  limitChipsLeft: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  limitChip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: colors.backgroundDark,
    borderWidth: 1,
    borderColor: colors.border,
  },
  limitChipActive: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: colors.primaryMuted,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  limitChipText: {
    color: colors.textSecondary,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.semibold,
  },
  limitChipTextActive: {
    color: colors.primary,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.bold,
  },
  limitSignToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: colors.primary,
  },
  limitSignText: {
    color: colors.backgroundDark,
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.bold,
  },
  limitSignTextSub: {
    color: colors.backgroundDark,
    fontSize: fontSizes.xs,
    fontWeight: fontWeights.semibold,
  },
  statusDescription: {
    fontSize: fontSizes.xs,
    color: colors.primaryLight,
    marginBottom: 18,
    paddingHorizontal: 2,
  },
  solveButton: {
    marginBottom: 8,
    borderRadius: 28,
  },
  fixedKeyboardContainer: {
    backgroundColor: colors.backgroundCard,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 10,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: colors.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 8,
  },
  keyboardTopUtilityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    marginBottom: 8,
  },
  cursorArrowsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  utilityButton: {
    padding: 4,
  },
  keyboardTabsRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 10,
  },
  keyboardTab: {
    flex: 1,
    paddingVertical: 6,
    alignItems: 'center',
    borderRadius: 20,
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
    lineHeight: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    fontWeight: fontWeights.medium,
  },
  keyboardTabTextActive: {
    color: colors.backgroundDark,
    fontWeight: fontWeights.bold,
  },
  keysGrid: {
    gap: 6,
  },
  keysRow: {
    flexDirection: 'row',
    gap: 6,
  },
  keyButton: {
    flex: 1,
    height: 42,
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
