import { Button } from '@/components/Button';
import { colors } from '@/constants/colors';
import { fontSizes, fontWeights } from '@/constants/typography';
import { removerToken } from '@/services/sessao';
import { buscarPerfil, Perfil } from '@/services/usuario';
import { Ionicons } from '@expo/vector-icons';
import { Href, router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface ProfileMenuItem {
  id: string;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
}

export default function PerfilScreen() {
  const insets = useSafeAreaInsets();
  const [perfil, setPerfil] = useState<Perfil | null>(null);

  useFocusEffect(
    useCallback(() => {
      let ativo = true;
      buscarPerfil()
        .then((dados) => ativo && setPerfil(dados))
        .catch(() => {});
      return () => {
        ativo = false;
      };
    }, []),
  );

  const iniciais = perfil
    ? perfil.nome
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((parte) => parte[0])
        .join('')
        .toUpperCase()
    : '';

  const menuItems: ProfileMenuItem[] = [
    {
      id: 'disciplinas',
      title: 'Minhas Disciplinas',
      icon: 'albums-outline',
      onPress: () => router.push('/(tabs)'),
    },
    {
      id: 'sinteses',
      title: 'Histórico de Sínteses',
      icon: 'sparkles-outline',
      onPress: () => router.push('/historico-sintese' as Href),
    },
    {
      id: 'resolucoes',
      title: 'Histórico de Resoluções',
      icon: 'calculator-outline',
      onPress: () => router.push('/historico-resolucoes' as Href),
    },
    {
      id: 'salvos',
      title: 'Conteúdos Salvos',
      icon: 'bookmark-outline',
      onPress: () => { },
    },
  ];

  const handleSair = async () => {
    await removerToken();
    router.replace('/login');
  };

  const confirmarSaida = () => {
    Alert.alert('Sair da conta', 'Deseja realmente sair?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: handleSair },
    ]);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: Math.max(insets.top, 12) + 32 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Cabeçalho do Perfil com Avatar */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarInitials}>{iniciais || '…'}</Text>
          </View>
          <Text style={styles.userName}>{perfil?.nome ?? 'Carregando...'}</Text>
          <Text style={styles.userEmail}>{perfil?.email ?? ''}</Text>
        </View>

        {/* Menu de Opções de Gerenciamento */}
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.menuItemRow,
                index === 0 && styles.menuItemFirst,
                index === menuItems.length - 1 && styles.menuItemLast,
              ]}
              onPress={item.onPress}
              activeOpacity={0.7}
            >
              <View style={styles.menuItemLeft}>
                <Ionicons name={item.icon} size={20} color={colors.primary} />
                <Text style={styles.menuItemTitle}>{item.title}</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={18}
                color={colors.textMuted}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* Seção Separada: Sobre o App */}
        <View style={styles.separateSection}>
          <TouchableOpacity
            style={styles.singleMenuItem}
            onPress={() => router.push('/sobre')}
            activeOpacity={0.7}
          >
            <View style={styles.menuItemLeft}>
              <Ionicons
                name="information-circle-outline"
                size={20}
                color={colors.primary}
              />
              <Text style={styles.menuItemTitle}>Sobre o App</Text>
            </View>
            <Ionicons
              name="chevron-forward"
              size={18}
              color={colors.textMuted}
            />
          </TouchableOpacity>
        </View>

        {/* Botão Sair da Conta */}
        <Button
          title="Sair da conta"
          variant="danger"
          size="md"
          onPress={confirmarSaida}
          style={styles.logoutButton}
        />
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
  profileHeader: {
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 28,
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  avatarInitials: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.backgroundDark,
  },
  userName: {
    fontSize: fontSizes.xl,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
  },
  menuContainer: {
    backgroundColor: colors.backgroundCard,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 16,
    overflow: 'hidden',
  },
  menuItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuItemFirst: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  menuItemLast: {
    borderBottomWidth: 0,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuItemTitle: {
    fontSize: fontSizes.md,
    color: colors.textPrimary,
    fontWeight: fontWeights.medium,
  },
  separateSection: {
    backgroundColor: colors.backgroundCard,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 16,
    overflow: 'hidden',
  },
  singleMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
  logoutButton: {
    marginTop: 0,
  },
});
