import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  RefreshControl,
  Alert,
  SectionList,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { api, Booking } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { colors, radii } from '../theme';
import { GradientButton } from '../components/ui';
import { STATUS_LABELS, RootStackParamList } from '../navigation/types';

export function HistoryScreen() {
  const { token } = useAuth();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [items, setItems] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!token) {
      setItems([]);
      setLoading(false);
      return;
    }
    setError(null);
    try {
      setItems(await api.myBookings(token));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      void load();
    }, [load]),
  );

  const sections = useMemo(() => {
    const map = new Map<string, Booking[]>();
    for (const b of items) {
      const key = new Date(b.startsAt).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      });
      const list = map.get(key) ?? [];
      list.push(b);
      map.set(key, list);
    }
    return Array.from(map.entries()).map(([title, data]) => ({ title, data }));
  }, [items]);

  const pay = async (id: string) => {
    if (!token) return;
    try {
      const pix = await api.createPix(token, id);
      Alert.alert('Pix gerado', pix.pixCopyPaste ?? 'Sem copia-e-cola', [
        {
          text: 'Simular pagamento',
          onPress: () => void api.payStub(token, id).then(() => load()),
        },
        { text: 'OK' },
      ]);
    } catch (e) {
      Alert.alert('Erro', (e as Error).message);
    }
  };

  if (!token) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Histórico</Text>
        <Text style={styles.subtitle}>Faça login para ver suas reservas.</Text>
        <GradientButton
          label="Entrar"
          onPress={() => navigation.navigate('Login')}
          style={{ marginTop: 16, alignSelf: 'stretch' }}
        />
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.teal} />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <Text style={styles.title}>Histórico</Text>
      <View style={styles.chip}>
        <Text style={styles.chipText}>HORÁRIOS ATIVOS</Text>
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <SectionList
        sections={sections}
        keyExtractor={(b) => b.id}
        stickySectionHeadersEnabled={false}
        refreshControl={
          <RefreshControl refreshing={false} onRefresh={load} />
        }
        contentContainerStyle={{ paddingBottom: 40 }}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhuma reserva ainda.</Text>
        }
        renderSectionHeader={({ section }) => (
          <Text style={styles.section}>{section.title.toUpperCase()}</Text>
        )}
        renderItem={({ item }) => {
          const active = ['hold_15m', 'payment_pending', 'confirmed'].includes(
            item.status,
          );
          return (
            <View style={styles.card}>
              <View style={styles.cardRow}>
                {active ? <View style={styles.dot} /> : <View style={styles.dotMuted} />}
                <View style={{ flex: 1 }}>
                  <Text style={styles.cardTitle}>
                    {item.venueName} · {item.courtName}
                  </Text>
                  <Text
                    style={[
                      styles.status,
                      item.status === 'confirmed' && styles.statusOk,
                      item.status === 'cancelled' && styles.statusCancel,
                    ]}
                  >
                    {STATUS_LABELS[item.status] ?? item.status}
                  </Text>
                  <Text style={styles.meta}>
                    {new Date(item.startsAt).toLocaleTimeString('pt-BR', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}{' '}
                    · R$ {(item.priceCents / 100).toFixed(2)}
                  </Text>
                </View>
              </View>
              {item.status === 'payment_pending' ? (
                <Pressable
                  style={styles.payBtn}
                  onPress={() => void pay(item.id)}
                >
                  <Text style={styles.payText}>Pagar Pix</Text>
                </Pressable>
              ) : null}
            </View>
          );
        }}
      />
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
  center: {
    flex: 1,
    backgroundColor: colors.white,
    padding: 24,
    justifyContent: 'center',
  },
  title: { fontSize: 28, fontWeight: '800', color: colors.ink },
  subtitle: { marginTop: 8, color: colors.muted },
  chip: {
    alignSelf: 'flex-start',
    marginTop: 12,
    marginBottom: 8,
    backgroundColor: colors.chipBg,
    borderRadius: radii.pill,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipText: {
    color: colors.sky,
    fontWeight: '700',
    fontSize: 11,
    letterSpacing: 0.6,
  },
  section: {
    marginTop: 16,
    marginBottom: 8,
    color: colors.muted,
    fontWeight: '700',
    fontSize: 12,
    letterSpacing: 0.4,
  },
  error: { color: colors.danger, marginBottom: 8 },
  empty: { color: colors.muted, marginTop: 24, textAlign: 'center' },
  card: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginBottom: 10,
  },
  cardRow: { flexDirection: 'row', gap: 10 },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.teal,
    marginTop: 6,
  },
  dotMuted: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
    marginTop: 6,
  },
  cardTitle: { fontWeight: '700', color: colors.ink, fontSize: 15 },
  status: { marginTop: 4, color: colors.tealDark, fontWeight: '700' },
  statusOk: { color: colors.success },
  statusCancel: { color: colors.muted },
  meta: { marginTop: 4, color: colors.muted, fontSize: 13 },
  payBtn: {
    marginTop: 12,
    backgroundColor: colors.sky,
    borderRadius: radii.pill,
    paddingVertical: 10,
    alignItems: 'center',
  },
  payText: { color: colors.white, fontWeight: '700' },
});
