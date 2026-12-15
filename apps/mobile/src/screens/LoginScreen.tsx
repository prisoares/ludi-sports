import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  SafeAreaView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { colors, radii } from '../theme';
import { BrandWordmark, GradientButton } from '../components/ui';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const { login } = useAuth();
  const [cpf, setCpf] = useState('39053344705');
  const [password, setPassword] = useState('ludi123');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true);
    try {
      await login(cpf, password);
      navigation.replace('MainTabs');
    } catch (e) {
      Alert.alert('Login falhou', (e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <SafeAreaView style={styles.root}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <BrandWordmark size={34} />

          <View style={styles.form}>
            <Text style={styles.label}>CPF</Text>
            <TextInput
              style={styles.input}
              placeholder="00000000000"
              placeholderTextColor={colors.muted}
              keyboardType="number-pad"
              value={cpf}
              onChangeText={setCpf}
            />

            <Text style={styles.label}>Senha</Text>
            <TextInput
              style={styles.input}
              placeholder="••••••••"
              placeholderTextColor={colors.muted}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <Pressable>
              <Text style={styles.forgot}>Esqueci minha senha</Text>
            </Pressable>

            <GradientButton
              label="Continue"
              onPress={() => void submit()}
              busy={busy}
              style={{ marginTop: 20 }}
            />
          </View>

          <Pressable onPress={() => navigation.navigate('CreateAccount')}>
            <Text style={styles.create}>
              Não tem conta? <Text style={styles.createLink}>Criar conta</Text>
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  content: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 28,
    paddingBottom: 40,
  },
  form: { marginTop: 40 },
  label: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.ink,
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.ink,
    backgroundColor: colors.white,
  },
  forgot: {
    marginTop: 12,
    color: colors.sky,
    fontWeight: '600',
    fontSize: 14,
  },
  create: {
    marginTop: 'auto',
    paddingTop: 32,
    textAlign: 'center',
    color: colors.ink,
    fontSize: 15,
  },
  createLink: { color: colors.sky, fontWeight: '700' },
});
