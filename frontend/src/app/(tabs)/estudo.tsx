import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Header } from '@/components/Header';
import { colors } from '@/constants/colors';
import { fontSizes, fontWeights } from '@/constants/typography';
import { gerarSinteseIA, type ModoEstudo, type SinteseResposta } from '@/services/estudo';
import { buscarMaterias, type Materia } from '@/services/materias';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

const MIN_CARACTERES = 3;

export default function EstudoScreen() {
  const [materias, setMaterias] = useState<Materia[]>([]);
  const [materiaId, setMateriaId] = useState<number | null>(null);
  const [modo, setModo] = useState<ModoEstudo>('rapido');
  const [inputText, setInputText] = useState('');
  const [gerando, setGerando] = useState(false);
  const [sintese, setSintese] = useState<SinteseResposta | null>(null);
  const [copiado, setCopiado] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let ativo = true;
      buscarMaterias()
        .then((dados) => {
          if (ativo) setMaterias(dados);
        })
        .catch(() => {});
      return () => {
        ativo = false;
      };
    }, []),
  );

  // Ao mudar qualquer entrada, a síntese anterior deixa de corresponder à tela
  const trocarModo = (novo: ModoEstudo) => {
    setModo(novo);
    setSintese(null);
  };

  const trocarMateria = (id: number) => {
    setMateriaId(id);
    setSintese(null);
  };

  const trocarTexto = (texto: string) => {
    setInputText(texto);
    setSintese(null);
  };

  const handleGerar = async () => {
    const texto = inputText.trim();
    if (texto.length < MIN_CARACTERES) {
      Alert.alert('Texto muito curto', `Digite pelo menos ${MIN_CARACTERES} caracteres.`);
      return;
    }

    setGerando(true);
    setSintese(null);
    try {
      const resultado = await gerarSinteseIA({
        modo,
        entrada: texto,
        ...(materiaId !== null ? { materiaId } : {}),
      });
      setSintese(resultado);
    } catch (erro) {
      const mensagem =
        erro instanceof Error && 'status' in erro
          ? erro.message
          : 'Não foi possível conectar ao servidor';
      Alert.alert('Erro ao gerar síntese', mensagem);
    } finally {
      setGerando(false);
    }
  };

  const textoCopia = sintese
    ? [
        sintese.titulo,
        '',
        ...sintese.resumo_executivo.map((item) => `• ${item}`),
        '',
        `Conceitos-chave: ${sintese.conceitos_chave.join(', ')}`,
        '',
        `Exemplo: ${sintese.exemplo_pratico}`,
      ].join('\n')
    : '';

  return (
    <View style={styles.container}>
      <Header title="Estudar" rightIcon="more" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Alternador de Modo */}
        <View style={styles.modeToggleContainer}>
          {(
            [
              { valor: 'rapido', rotulo: 'Resumo Rápido' },
              { valor: 'aprofundado', rotulo: 'Pesquisa Aprofundada' },
            ] as const
          ).map((opcao) => {
            const ativo = modo === opcao.valor;
            return (
              <TouchableOpacity
                key={opcao.valor}
                style={[styles.modeButton, ativo && styles.modeButtonActive]}
                onPress={() => trocarModo(opcao.valor)}
                activeOpacity={0.8}
              >
                <Text style={[styles.modeButtonText, ativo && styles.modeButtonTextActive]}>
                  {opcao.rotulo}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Campo de entrada */}
        <View style={styles.inputCard}>
          <TextInput
            style={styles.textInput}
            multiline
            placeholder="Cole anotações ou digite um conceito (ex: Primeira Lei da Termodinâmica)..."
            placeholderTextColor={colors.textMuted}
            value={inputText}
            onChangeText={trocarTexto}
            maxLength={5000}
          />
        </View>

        {/* Filtro de matérias vindo da API */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tagsScroll}
          contentContainerStyle={styles.tagsContainer}
        >
          {materias.map((materia) => {
            const ativo = materiaId === materia.id;
            return (
              <TouchableOpacity
                key={materia.id}
                style={[styles.subjectTag, ativo && styles.subjectTagSelected]}
                onPress={() => trocarMateria(materia.id)}
                activeOpacity={0.7}
              >
                <Text style={[styles.subjectTagText, ativo && styles.subjectTagTextSelected]}>
                  {materia.nome}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Botão de geração */}
        <Button
          title="Gerar Síntese Didática"
          variant="purple"
          size="lg"
          loading={gerando}
          icon={<Ionicons name="sparkles" size={18} color={colors.backgroundDark} />}
          onPress={handleGerar}
          style={styles.generateButton}
        />

        {gerando && (
          <Text style={styles.statusText}>Gerando síntese, isso pode levar alguns segundos…</Text>
        )}

        {/* Resultado */}
        {sintese && (
          <Card style={styles.resultCard}>
            <Text style={styles.execSummaryTag}>RESUMO EXECUTIVO</Text>
            <Text style={styles.tituloSintese}>{sintese.titulo}</Text>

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

            <Button
              title={copiado ? 'Copiado!' : 'Copiar Resumo'}
              variant="dark"
              size="md"
              icon={
                <Ionicons
                  name={copiado ? 'checkmark' : 'copy-outline'}
                  size={16}
                  color={copiado ? colors.accentGreen : colors.textPrimary}
                />
              }
              onPress={() => {
                // Cópia real depende do expo-clipboard; por ora apenas mostra o texto
                setCopiado(true);
                setTimeout(() => setCopiado(false), 2000);
              }}
              style={styles.copyButton}
            />
          </Card>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 28 },
  modeToggleContainer: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundCard,
    borderRadius: 14,
    padding: 4,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 16,
  },
  modeButton: { flex: 1, paddingVertical: 10, alignItems: 'center', borderRadius: 10 },
  modeButtonActive: { backgroundColor: colors.primary },
  modeButtonText: {
    fontSize: fontSizes.sm,
    fontWeight: fontWeights.semibold,
    color: colors.textSecondary,
  },
  modeButtonTextActive: { color: colors.backgroundDark, fontWeight: fontWeights.bold },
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
  tagsScroll: { marginBottom: 20 },
  tagsContainer: { flexDirection: 'row', gap: 8 },
  subjectTag: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.backgroundCard,
    borderWidth: 1,
    borderColor: colors.border,
  },
  subjectTagSelected: { backgroundColor: colors.primaryMuted, borderColor: colors.primary },
  subjectTagText: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    fontWeight: fontWeights.medium,
  },
  subjectTagTextSelected: { color: colors.primary, fontWeight: fontWeights.semibold },
  generateButton: { marginBottom: 12 },
  statusText: {
    fontSize: fontSizes.xs,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 16,
  },
  resultCard: { padding: 18, marginTop: 8 },
  execSummaryTag: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 8,
  },
  tituloSintese: {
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
  bulletText: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: fontSizes.sm,
    lineHeight: 20,
  },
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
  exemploText: {
    color: colors.textSecondary,
    fontSize: fontSizes.sm,
    lineHeight: 20,
  },
  copyButton: { marginTop: 4 },
});