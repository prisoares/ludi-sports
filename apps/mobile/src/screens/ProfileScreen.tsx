import React from 'react';
import { View, Text, StyleSheet, Pressable, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { colors, radii } from '../theme';
import { GradientButton } from '../components/ui';
import type { RootStackParamList } from '../navigation/types';

function Row({
  icon,
  label,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress?: () => void;
}) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <Ionicons name={icon} size={22} color={colors.ink} />
      <Text style={styles.rowLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={18} color={colors.muted} />
    </Pressable>
  );
}

export function ProfileScreen() {
  const { user, logout, switchRole } = useAuth();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  if (!user) {
    return (
      <View style={styles.root}>
        <Text style={styles.title}>Perfil</Text>
        <Text style={styles.subtitle}>Entre para gerenciar sua conta.</Text>
        <GradientButton
          label="Fazer login"
          onPress={() => navigation.navigate('Login')}
          style={{ marginTop: 24 }}
        />
      </View>
    );
  }

  const initials = user.name
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Perfil</Text>

      <View style={styles.avatarWrap}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>
        <View style={styles.editBadge}>
          <Ionicons name="pencil" size={12} color={colors.white} />
        </View>
      </View>
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.meta}>{user.email}</Text>

      <View style={styles.card}>
        <Row icon="person-outline" label="Dados da conta" />
        <Row icon="card-outline" label="Formas de pagamento" />
        <Row icon="settings-outline" label="Configurações" />
        <Row
          icon="swap-horizontal-outline"
          label={`Trocar para ${user.activeRole === 'PARTNER' ? 'Usuário' : 'Parceiro'}`}
          onPress={() =>
            void switchRole(
              user.activeRole === 'PARTNER' ? 'USER' : 'PARTNER',
            ).catch((e) => Alert.alert('Erro', (e as Error).message))
          }
        />
        {user.activeRole === 'PARTNER' || user.roles.includes('PARTNER') ? (
          <Row
            icon="mail-outline"
            label="Inbox de solicitações"
            onPress={() => navigation.navigate('PartnerInbox')}
          />
        ) : null}
      </View>

      <Pressable
        style={styles.logout}
        onPress={() =>
          void logout().then(() => navigation.navigate('Welcome'))
        }
      >
        <Text style={styles.logoutText}>Sair da conta</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.white,
    paddingHorizontal: 20,
    paddingTop: 56,
  },
  title: { fontSize: 28, fontWeight: '800', color: colors.ink },
  subtitle: { marginTop: 8, color: colors.muted },
  avatarWrap: {
    alignSelf: 'center',
    marginTop: 28,
    marginBottom: 12,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.chipBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 28, fontWeight: '800', color: colors.sky },
  editBadge: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  name: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '700',
    color: colors.ink,
  },
  meta: { textAlign: 'center', marginTop: 4, color: colors.muted },
  card: {
    marginTop: 28,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowLabel: { flex: 1, fontSize: 15, fontWeight: '600', color: colors.ink },
  logout: { marginTop: 28, alignItems: 'center' },
  logoutText: { color: colors.danger, fontWeight: '700', fontSize: 15 },
});
