import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { api, Venue } from '../api/client';
import { colors, radii } from '../theme';
import { BrandMark } from '../components/ui';
import type { RootStackParamList } from '../navigation/types';

export function MapScreen() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      setVenues(await api.venues());
    } catch {
      setVenues([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.teal} />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Pressable hitSlop={12}>
          <Ionicons name="notifications-outline" size={24} color={colors.ink} />
        </Pressable>
        <BrandMark size={40} />
        <Pressable hitSlop={12}>
          <Ionicons name="search-outline" size={24} color={colors.ink} />
        </Pressable>
      </View>

      <View style={styles.mapPlane}>
        <Text style={styles.mapHint}>Porto Alegre</Text>
        {venues.map((v, i) => {
          const left = 18 + ((i * 37) % 60);
          const top = 28 + ((i * 29) % 50);
          return (
            <Pressable
              key={v.id}
              style={[styles.pin, { left: `${left}%`, top: `${top}%` }]}
              onPress={() =>
                navigation.navigate('VenueDetail', { slug: v.slug })
              }
            >
              <Ionicons name="location-sharp" size={28} color={colors.teal} />
              <View style={styles.pinBubble}>
                <Text style={styles.pinLabel} numberOfLines={1}>
                  {v.name}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      <FlatList
        data={venues}
        keyExtractor={(v) => v.id}
        refreshControl={
          <RefreshControl refreshing={false} onRefresh={load} />
        }
        contentContainerStyle={{ gap: 8, padding: 16, paddingBottom: 40 }}
        renderItem={({ item }) => (
          <Pressable
            style={styles.row}
            onPress={() =>
              navigation.navigate('VenueDetail', { slug: item.slug })
            }
          >
            <Text style={styles.rowTitle}>{item.name}</Text>
            <Text style={styles.rowMeta}>{item.neighborhood}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white, paddingTop: 52 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  mapPlane: {
    marginHorizontal: 16,
    height: 220,
    borderRadius: radii.lg,
    backgroundColor: '#E8F0E9',
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: colors.border,
  },
  mapHint: {
    position: 'absolute',
    top: 12,
    left: 12,
    color: colors.navy,
    fontWeight: '700',
    fontSize: 12,
  },
  pin: {
    position: 'absolute',
    alignItems: 'center',
  },
  pinBubble: {
    backgroundColor: colors.white,
    borderRadius: radii.pill,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: -4,
    maxWidth: 100,
    borderWidth: 1,
    borderColor: colors.border,
  },
  pinLabel: { fontSize: 10, fontWeight: '700', color: colors.ink },
  row: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  rowTitle: { fontWeight: '700', color: colors.ink },
  rowMeta: { marginTop: 2, color: colors.muted, fontSize: 13 },
});
