import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Linking,
} from 'react-native';
import { colors } from '@/constants/colors';
import { Header } from '@/components/Header';
import { Logo } from '@/components/Logo';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { fontSizes, fontWeights } from '@/constants/typography';
import { Ionicons } from '@expo/vector-icons';

export default function SobreScreen() {
  const handleOpenLink = (url: string) => {
    Linking.openURL(url).catch(() => {});
  };

  return (
    <View style={styles.container}>
      <Header title="Sobre" showBack />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Logo e Versão */}
        <View style={styles.logoSection}>
          <Logo size={80} showText={false} style={styles.logo} />
          <View style={styles.brandRow}>
            <Text style={styles.brandSintax}>Sintax</Text>
            <Text style={styles.brandEdu}>Edu</Text>
          </View>
          <Text style={styles.versionText}>Versão 1.0.0 (Beta)</Text>
        </View>

        {/* Descrição Institucional */}
        <Text style={styles.appDescription}>
          Aplicativo de estudo em ciências exatas com calculadora analítica passo
          a passo e síntese didática por IA, desenvolvido como requisito final
          para avaliação acadêmica.
        </Text>

        {/* Card do Desenvolvedor */}
        <Card style={styles.devCard}>
          <Text style={styles.devRoleHeader}>DESENVOLVEDOR</Text>
          <Text style={styles.devName}>Felipe Augusto Felicio Ignacio</Text>
          <Text style={styles.devCourse}>
            Bacharelado em Ciência da Computação
          </Text>
        </Card>

        {/* Botões de Contato / Redes */}
        <View style={styles.buttonsRow}>
          <View style={styles.buttonHalf}>
            <Button
              title="GitHub"
              variant="dark"
              size="md"
              icon={<Ionicons name="logo-github" size={18} color="#FFFFFF" />}
              onPress={() => handleOpenLink('https://github.com/FeLipe12A')}
            />
          </View>
          <View style={styles.buttonHalf}>
            <Button
              title="Linkedin"
              variant="dark"
              size="md"
              icon={<Ionicons name="logo-linkedin" size={18} color={colors.primary} />}
              onPress={() => handleOpenLink('https://linkedin.com')}
            />
          </View>
        </View>

        {/* Rodapé Acadêmico */}
        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>
            © 2026 SintaxEdu · Projeto acadêmico
          </Text>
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
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 40,
    alignItems: 'center',
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    marginBottom: 16,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  brandSintax: {
    fontSize: fontSizes.xxl,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
  },
  brandEdu: {
    fontSize: fontSizes.xxl,
    fontWeight: fontWeights.bold,
    color: colors.primary,
  },
  versionText: {
    fontSize: fontSizes.xs,
    color: colors.textSecondary,
  },
  appDescription: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
    paddingHorizontal: 8,
  },
  devCard: {
    width: '100%',
    padding: 18,
    marginBottom: 20,
  },
  devRoleHeader: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  devName: {
    fontSize: fontSizes.md,
    fontWeight: fontWeights.bold,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  devCourse: {
    fontSize: fontSizes.sm,
    color: colors.textSecondary,
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
    marginBottom: 40,
  },
  buttonHalf: {
    flex: 1,
  },
  footerContainer: {
    marginTop: 'auto',
    alignItems: 'center',
  },
  footerText: {
    fontSize: fontSizes.xs,
    color: colors.textMuted,
  },
});
