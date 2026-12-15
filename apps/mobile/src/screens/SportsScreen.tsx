import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  ActivityIndicator,
  Image,
  RefreshControl,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { api, Sport, Venue } from '../api/client';
import { colors, radii, sportImages } from '../theme';
import type { RootStackParamList } from '../navigation/types';

export function SportsScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [sports, setSports] = useState<Sport[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<'grid' | 'venues'>('grid');

  const loadSports = useCallback(async () => {
    setError(null);
    try {
      const data = await api.sports();
      setSports(data);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  const pickSport = async (slug: string) => {
    setSelected(slug);
    setMode('venues');
    try {
      setVenues(await api.venues(slug));
    } catch (e) {
      setError((e as Error).message);
    }
  };

  useFocusEffect(
    useCallback(() => {
      void loadSports();
    }, [loadSports]),
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.teal} />
      </View>
    );
  }

  if (mode === 'venues') {
    const sportName =
      sports.find((s) => s.slug === selected)?.name ?? 'Esportes';
    return (
      <View style={styles.root}>
        <View style={styles.topBar}>
          <Pressable
            hitSlop={12}
            onPress={() => {
              setMode('grid');
              setSelected(null);
            }}
          >
            <Ionicons name="arrow-back" size={24} color={colors.ink} />
          </Pressable>
          <Text style={styles.topTitle}>{sportName}</Text>
          <View style={{ width: 24 }} />
        </View>
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <FlatList
          data={venues}
          keyExtractor={(v) => v.id}
          refreshControl={
            <RefreshControl
              refreshing={false}
              onRefresh={() => selected && void pickSport(selected)}
            />
          }
          contentContainerStyle={{ padding: 20, gap: 12, paddingBottom: 40 }}
          ListEmptyComponent={
            <Text style={styles.empty}>Nenhum local para este esporte.</Text>
          }
          renderItem={({ item }) => (
            <Pressable
              style={styles.venueCard}
              onPress={() =>
                navigation.navigate('VenueDetail', { slug: item.slug })
              }
            >
              <Text style={styles.venueTitle}>{item.name}</Text>
              <Text style={styles.venueMeta}>
                {item.neighborhood} · a partir de R${' '}
                {(item.minPriceCents / 100).toFixed(0)}
              </Text>
              <Text style={styles.venueAddr}>{item.address}</Text>
            </Pressable>
          )}
        />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <View style={styles.topBar}>
        <View style={{ width: 24 }} />
        <Text style={styles.topTitle}>Todos os esportes</Text>
        <Pressable hitSlop={12}>
          <Text style={styles.filter}>Filtro</Text>
        </Pressable>
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <FlatList
        data={sports}
        keyExtractor={(s) => s.id}
        numColumns={2}
        columnWrapperStyle={{ gap: 16, paddingHorizontal: 20 }}
        contentContainerStyle={{ gap: 20, paddingVertical: 16, paddingBottom: 40 }}
        renderItem={({ item }) => (
          <Pressable
            style={styles.gridItem}
            onPress={() => void pickSport(item.slug)}
          >
            <Image
              source={
                sportImages[item.slug] ??
                require('../../assets/figma/sport-fut-society.png')
              }
              style={styles.gridImg}
            />
            <Text style={styles.gridLabel}>{item.name}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white, paddingTop: 52 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  topTitle: { fontSize: 18, fontWeight: '800', color: colors.ink },
  filter: { color: colors.sky, fontWeight: '600' },
  error: { color: colors.danger, marginHorizontal: 20, marginBottom: 8 },
  gridItem: { flex: 1, alignItems: 'center', marginBottom: 4 },
  gridImg: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 22,
    maxWidth: 160,
    resizeMode: 'cover',
    backgroundColor: colors.chipBg,
  },
  gridLabel: {
    marginTop: 10,
    fontWeight: '700',
    fontSize: 14,
    color: colors.ink,
    textAlign: 'center',
  },
  venueCard: {
    backgroundColor: colors.white,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  venueTitle: { fontSize: 17, fontWeight: '700', color: colors.ink },
  venueMeta: { marginTop: 4, color: colors.tealDark, fontWeight: '600' },
  venueAddr: { marginTop: 4, color: colors.muted, fontSize: 13 },
  empty: { color: colors.muted, marginTop: 24, textAlign: 'center' },
});
