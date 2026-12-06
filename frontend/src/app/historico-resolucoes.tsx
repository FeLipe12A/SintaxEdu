import { Card } from '@/components/Card';
import { Header } from '@/components/Header';
import { colors } from '@/constants/colors';
import { fontSizes, fontWeights, mathFontFamily } from '@/constants/typography';
import { listarSolucoes, type ItemHistorico } from '@/services/calculadora';
import { Ionicons } from '@expo/vector-icons';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const ROTULOS = {
  derivada: 'Derivada',
  integral: 'Integral',
  limite: 'Limite',
  algebra: 'Álgebra',
} as const;

const formatarData = (iso: string) => {
  const d = new Date(iso);
  const p = (n: number) => String(n).padStart(2, '0');
  return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`;
};

export default function HistoricoResolucoesScreen() {
  const [itens, setItens] = useState<ItemHistorico[]>([]);
  const [carregando, setCarregando] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let ativo = true;
      listarSolucoes(true)
        .then((dados) => ativo && setItens(dados))
        .catch(() => ativo && setItens([]))
        .finally(() => ativo && setCarregando(false));
      return () => {
        ativo = false;
      };
    }, []),
  );

  return (
    <View style={styles.container}>
      <Header title="Histórico de Resoluções" showBack />

      <ScrollView contentContainerStyle={styles.conteudo} showsVerticalScrollIndicator={false}>
        {carregando && <ActivityIndicator color={colors.primary} style={{ marginTop: 24 }} />}

        {!carregando && itens.length === 0 && (
          <Text style={styles.vazio}>
            Nenhuma resolução salva ainda. Salve um cálculo na tela de Solução para vê-lo aqui.
          </Text>
        )}

        {itens.map((item) => (
          <TouchableOpacity
            key={item.id}
            activeOpacity={0.8}
            onPress={() => router.push({ pathname: '/solucao', params: { id: String(item.id) } })}
          >
            <Card style={styles.item}>
              <View style={styles.topo}>
                <Text style={styles.rotulo}>{ROTULOS[item.operacao]}</Text>
                <Text style={styles.data}>{formatarData(item.criado_em)}</Text>
              </View>
              <Text style={styles.expressao}>{item.expressao}</Text>
              <Text style={styles.resultado} numberOfLines={2}>
                = {item.resultado_texto}
              </Text>
              <View style={styles.rodape}>
                <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
              </View>
            </Card>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: colors.background 
    },
    conteudo: { 
        paddingHorizontal: 20, 
        paddingBottom: 28, 
        gap: 12 
    },
    vazio: { 
        color: colors.textSecondary, 
        fontSize: fontSizes.sm, 
        lineHeight: 20, 
        marginTop: 24, 
        textAlign: 'center' 
    },
    item: { 
        padding: 16 
    },
    topo: { 
        flexDirection: 'row', 
        justifyContent: 'space-between', 
        marginBottom: 8 
    },
    rotulo: { 
        color: colors.primary, 
        fontSize: fontSizes.xs, 
        fontWeight: fontWeights.bold 
    },
    data: { 
        color: colors.textMuted, 
        fontSize: fontSizes.xs 
    },
    expressao: { 
        fontFamily: mathFontFamily, 
        fontSize: fontSizes.md, 
        color: colors.textPrimary, 
        marginBottom: 6 
    },
    resultado: { 
        fontFamily: mathFontFamily, 
        fontSize: fontSizes.sm, 
        color: colors.textSecondary 
    },
    rodape: { 
        alignItems: 'flex-end', 
        marginTop: 8 
    },
});