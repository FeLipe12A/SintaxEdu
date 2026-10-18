import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Text,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '@/constants/colors';
import { Header } from '@/components/Header';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { fontSizes, fontWeights } from '@/constants/typography';

const subjects = ['Cálculo', 'Física', 'Química', 'Biologia', 'História'];

export default function EstudoScreen() {
  const [mode, setMode] = useState<'rapido' | 'aprofundado'>('rapido');
  const [selectedSubject, setSelectedSubject] = useState('Física');
  const [inputText, setInputText] = useState('Primeira Lei da Termodinâmica');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <View style={styles.container}>
      <Header title="Estudar" rightIcon="more" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Alternador de Modo: Resumo Rápido vs Pesquisa Aprofundada */}
        <View style={styles.modeToggleContainer}>
          <TouchableOpacity
            style={[
              styles.modeButton,
              mode === 'rapido' && styles.modeButtonActive,
            ]}
            onPress={() => setMode('rapido')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.modeButtonText,
                mode === 'rapido' && styles.modeButtonTextActive,
              ]}
            >
              Resumo Rápido
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.modeButton,
              mode === 'aprofundado' && styles.modeButtonActive,
            ]}
            onPress={() => setMode('aprofundado')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.modeButtonText,
                mode === 'aprofundado' && styles.modeButtonTextActive,
              ]}
            >
              Pesquisa Aprofundada
            </Text>
          </TouchableOpacity>
        </View>

        {/* Campo de Entrada de Texto / Dúvidas */}
        <View style={styles.inputCard}>
          <TextInput
            style={styles.textInput}
            multiline
            placeholder="Cole anotações ou digite um conceito (ex: Primeira Lei da Termodinâmica)..."
            placeholderTextColor={colors.textMuted}
            value={inputText}
            onChangeText={setInputText}
          />
        </View>

        {/* Filtros de Tags de Disciplinas */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tagsScroll}
          contentContainerStyle={styles.tagsContainer}
        >
          {subjects.map((sub) => {
            const isSelected = selectedSubject === sub;
            return (
              <TouchableOpacity
                key={sub}
                style={[
                  styles.subjectTag,
                  isSelected && styles.subjectTagSelected,
                ]}
                onPress={() => setSelectedSubject(sub)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.subjectTagText,
                    isSelected && styles.subjectTagTextSelected,
                  ]}
                >
                  {sub}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Botão de Ação: Gerar Síntese Didática */}
        <Button
          title="Gerar Síntese Didática"
          variant="purple"
          size="lg"
          icon={<Ionicons name="sparkles" size={18} color={colors.backgroundDark} />}
          onPress={() => {}}
          style={styles.generateButton}
        />

        {/* Card Estruturado de Resumo Executivo */}
        <Card style={styles.resultCard}>
          <Text style={styles.execSummaryTag}>RESUMO EXECUTIVO</Text>

          <View style={styles.bulletList}>
            <View style={styles.bulletItem}>
              <View style={styles.bulletDot} />
              <Text style={styles.bulletText}>
                A energia interna de um sistema isolado permanece constante — a
                energia não é criada nem destruída.
              </Text>
            </View>

            <View style={styles.bulletItem}>
              <View style={styles.bulletDot} />
              <Text style={styles.bulletText}>
                A variação de energia interna (ΔU) equivale ao calor recebido (Q)
                menos o trabalho realizado (W).
              </Text>
            </View>

            <View style={styles.bulletItem}>
              <View style={styles.bulletDot} />
              <Text style={styles.bulletText}>
                É a aplicação da conservação de energia aos processos
                termodinâmicos fundamentais.
              </Text>
            </View>
          </View>

          {/* Botão de Copiar Resumo */}
          <Button
            title={copied ? 'Copiado!' : 'Copiar Resumo'}
            variant="dark"
            size="md"
            icon={
              <Ionicons
                name={copied ? 'checkmark' : 'copy-outline'}
                size={16}
                color={copied ? colors.accentGreen : colors.textPrimary}
              />
            }
            onPress={handleCopy}
            style={styles.copyButton}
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
  modeToggleContainer: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundCard,
    borderRadius: 14,
    padding: 4,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 16,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  modeButtonActive: {
    backgroundColor: colors.primary,
  },
  modeButtonText: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
    color: colors.textSecondary,
  },
  modeButtonTextActive: {
    color: colors.backgroundDark,
    fontWeight: fontWeights.bold,
  },
  inputCard: {
    backgroundColor: colors.backgroundCard,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 120,
    marginBottom: 16,
  },
  textInput: {
    color: colors.textPrimary,
    fontSize: fontSizes.md,
    lineHeight: 22,
    textAlignVertical: 'top',
  },
  tagsScroll: {
    marginBottom: 20,
  },
  tagsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  subjectTag: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.backgroundCard,
    borderWidth: 1,
    borderColor: colors.border,
  },
  subjectTagSelected: {
    backgroundColor: colors.primaryMuted,
    borderColor: colors.primary,
  },
  subjectTagText: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    fontWeight: fontWeights.medium,
  },
  subjectTagTextSelected: {
    color: colors.primary,
    fontWeight: fontWeights.semibold,
  },
  generateButton: {
    marginBottom: 20,
  },
  resultCard: {
    padding: 18,
  },
  execSummaryTag: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 14,
  },
  bulletList: {
    gap: 12,
    marginBottom: 16,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bulletDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginTop: 8,
    marginRight: 10,
  },
  bulletText: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: fontSizes.sm,
    lineHeight: 20,
  },
  copyButton: {
    marginTop: 4,
  },
});
