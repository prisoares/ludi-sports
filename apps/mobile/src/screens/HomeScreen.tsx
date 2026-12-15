import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  ScrollView,
  Image,
  FlatList,
} from 'react-native';
import {
  CompositeNavigationProp,
  useFocusEffect,
  useNavigation,
} from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { api, Booking, Sport, Venue } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { colors, radii, sportImages } from '../theme';
import { BrandMark } from '../components/ui';
import {
  STATUS_LABELS,
  RootStackParamList,
  MainTabParamList,
} from '../navigation/types';

type Nav = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Inicio'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export function HomeScreen() {
  const { token, user } = useAuth();
  const navigation = useNavigation<Nav>();
  const [upcoming, setUpcoming] = useState<Booking[]>([]);
  const [sports, setSports] = useState<Sport[]>([]);
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      setLoading(true);
      void Promise.all([
        api.sports().catch(() => [] as Sport[]),
        api.venues().catch(() => [] as Venue[]),
        token
          ? api.myBookings(token).catch(() => [] as Booking[])
          : Promise.resolve([] as Booking[]),
      ]).then(([sp, vn, bookings]) => {
        if (cancelled) return;
        setSports(sp);
        setVenues(vn);
        setUpcoming(
          bookings.filter((b) =>
            ['hold_15m', 'payment_pending', 'confirmed'].includes(b.status),
          ),
        );
        setLoading(false);
      });
      return () => {
        cancelled = true;
      };
    }, [token]),
  );

  const nearby = venues.slice(0, 6);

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

      {loading ? (
        <ActivityIndicator style={{ marginTop: 40 }} color={colors.teal} />
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 28 }}
        >
          {user?.activeRole === 'PARTNER' ? (
            <Pressable
              style={styles.inbox}
              onPress={() => navigation.navigate('PartnerInbox')}
            >
              <Text style={styles.inboxText}>Abrir inbox do parceiro</Text>
            </Pressable>
          ) : null}

          <FlatList
            horizontal
            data={sports}
            keyExtractor={(s) => s.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.sportRow}
            renderItem={({ item }) => (
              <Pressable
                style={styles.sportTile}
                onPress={() => navigation.navigate('Esportes')}
              >
                <Image
                  source={
                    sportImages[item.slug] ??
                    require('../../assets/figma/sport-fut-society.png')
                  }
                  style={styles.sportImg}
                />
                <Text style={styles.sportLabel} numberOfLines={1}>
                  {item.name.replace('Futebol society', 'Fut society')}
                </Text>
              </Pressable>
            )}
          />

          <View style={styles.sectionHead}>
            <Text style={styles.sectionTitle}>Quadras Próximas</Text>
            <Pressable onPress={() => navigation.navigate('Mapa')}>
              <Text style={styles.sectionLink}>Ver mapa ›</Text>
            </Pressable>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.nearbyRow}
          >
            {nearby.map((v, i) => (
              <Pressable
                key={v.id}
                style={styles.nearbyCard}
                onPress={() =>
                  navigation.navigate('VenueDetail', { slug: v.slug })
                }
              >
                <View
                  style={[
                    styles.nearbyImg,
                    {
                      backgroundColor:
                        i % 3 === 0
                          ? '#B8E000'
                          : i % 3 === 1
                            ? '#1ECFA0'
                            : '#94A3B8',
                    },
                  ]}
                >
                  <View style={styles.nearbyLogo}>
                    <Text style={styles.nearbyLogoText}>
                      {v.name.slice(0, 1)}
                    </Text>
                  </View>
                </View>
                <Text style={styles.nearbyName} numberOfLines={1}>
                  {v.name}
                </Text>
                <Text style={styles.nearbyMeta}>
                  {v.neighborhood} · R${' '}
                  {(v.minPriceCents / 100).toFixed(0)}+
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          <Text style={[styles.sectionTitle, { marginHorizontal: 20 }]}>
            Todas as Quadras
          </Text>
          <View style={{ paddingHorizontal: 20, gap: 10, marginTop: 10 }}>
            {venues.map((v) => (
              <Pressable
                key={v.id}
                style={styles.listRow}
                onPress={() =>
                  navigation.navigate('VenueDetail', { slug: v.slug })
                }
              >
                <View style={[styles.listThumb, { backgroundColor: '#B8E000' }]}>
                  <Text style={styles.listThumbText}>{v.name.slice(0, 1)}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.listTitle}>{v.name}</Text>
                  <Text style={styles.listMeta}>
                    {v.neighborhood} · R${' '}
                    {(v.minPriceCents / 100).toFixed(0)}–
                    {((v.minPriceCents * 2) / 100).toFixed(0)}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>

          {upcoming.length > 0 ? (
            <View style={{ paddingHorizontal: 20, marginTop: 24 }}>
              <Text style={styles.sectionTitle}>Suas próximas</Text>
              {upcoming.slice(0, 3).map((b) => (
                <View key={b.id} style={styles.upcoming}>
                  <View style={styles.dot} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.listTitle}>{b.venueName}</Text>
                    <Text style={styles.listMeta}>
                      {STATUS_LABELS[b.status] ?? b.status} ·{' '}
                      {new Date(b.startsAt).toLocaleString('pt-BR')}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          ) : null}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white, paddingTop: 52 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  inbox: {
    marginHorizontal: 20,
    marginBottom: 12,
    backgroundColor: colors.navy,
    borderRadius: radii.md,
    padding: 12,
    alignItems: 'center',
  },
  inboxText: { color: colors.white, fontWeight: '700' },
  sportRow: { paddingHorizontal: 16, gap: 12, paddingBottom: 8 },
  sportTile: { width: 88, alignItems: 'center' },
  sportImg: {
    width: 76,
    height: 76,
    borderRadius: 18,
  },
  sportLabel: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: '600',
    color: colors.ink,
    textAlign: 'center',
  },
  sectionHead: {
    marginTop: 18,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.ink,
  },
  sectionLink: { color: colors.sky, fontWeight: '600' },
  nearbyRow: { paddingHorizontal: 16, gap: 12, paddingTop: 12 },
  nearbyCard: { width: 150 },
  nearbyImg: {
    width: 150,
    height: 150,
    borderRadius: radii.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nearbyLogo: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nearbyLogoText: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.navy,
  },
  nearbyName: {
    marginTop: 8,
    fontWeight: '700',
    color: colors.ink,
    fontSize: 15,
  },
  nearbyMeta: { marginTop: 2, color: colors.muted, fontSize: 12 },
  listRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  listThumb: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listThumbText: { fontWeight: '800', color: colors.navy, fontSize: 18 },
  listTitle: { fontWeight: '700', color: colors.ink, fontSize: 15 },
  listMeta: { marginTop: 2, color: colors.muted, fontSize: 13 },
  upcoming: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
    padding: 12,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.teal,
    marginTop: 6,
  },
});
