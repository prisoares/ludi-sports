import React, { useCallback, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Alert,
  Image,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { api, Venue } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { colors, gradients, radii } from '../theme';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'VenueDetail'>;

function nextEveningSlot(): { startsAt: string; endsAt: string } {
  const start = new Date();
  start.setDate(start.getDate() + 2);
  start.setHours(19, 0, 0, 0);
  const end = new Date(start);
  end.setHours(20, 0, 0, 0);
  return { startsAt: start.toISOString(), endsAt: end.toISOString() };
}

const DAYS = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB'] as const;

export function VenueDetailScreen({ navigation, route }: Props) {
  const { token } = useAuth();
  const [venue, setVenue] = useState<Venue | null>(null);
  const [courtId, setCourtId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const slot = useMemo(() => nextEveningSlot(), []);
  const dayChips = useMemo(() => {
    const base = new Date(slot.startsAt);
    return [0, 1, 2].map((offset) => {
      const d = new Date(base);
      d.setDate(base.getDate() + offset);
      return { label: DAYS[d.getDay()], date: d.getDate(), active: offset === 0 };
    });
  }, [slot.startsAt]);

  useFocusEffect(
    useCallback(() => {
      void api
        .venue(route.params.slug)
        .then((v) => {
          setVenue(v);
          setCourtId(v.courts[0]?.id ?? null);
        })
        .catch((e) => setError((e as Error).message));
    }, [route.params.slug]),
  );

  const requestBooking = async () => {
    if (!token) {
      Alert.alert('Login necessário', 'Entre para solicitar uma reserva.');
      navigation.navigate('Login');
      return;
    }
    if (!courtId) return;
    setBusy(true);
    setError(null);
    try {
      const booking = await api.createBooking(token, {
        courtId,
        startsAt: slot.startsAt,
        endsAt: slot.endsAt,
      });
      Alert.alert(
        'Pedido enviado',
        `Hold de 15 min. Status: ${booking.status}`,
        [
          {
            text: 'Ver histórico',
            onPress: () => navigation.navigate('MainTabs'),
          },
        ],
      );
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  if (!venue) {
    return (
      <View style={styles.center}>
        {error ? (
          <Text style={styles.error}>{error}</Text>
        ) : (
          <ActivityIndicator color={colors.teal} />
        )}
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={styles.heroWrap}>
          <Image
            source={require('../../assets/figma/venue-hero.png')}
            style={styles.hero}
          />
          <Pressable
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
            hitSlop={8}
          >
            <Ionicons name="chevron-back" size={22} color={colors.ink} />
          </Pressable>
        </View>

        <View style={styles.body}>
          <View style={styles.titleRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{venue.name}</Text>
              <Text style={styles.addr}>{venue.address}</Text>
            </View>
            <Ionicons name="heart-outline" size={26} color={colors.teal} />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.days}
          >
            {dayChips.map((d) => (
              <View
                key={`${d.label}-${d.date}`}
                style={[styles.dayChip, d.active && styles.dayChipActive]}
              >
                <Text
                  style={[styles.dayLabel, d.active && styles.dayLabelActive]}
                >
                  {d.label}
                </Text>
                <Text
                  style={[styles.dayNum, d.active && styles.dayLabelActive]}
                >
                  {d.date}
                </Text>
              </View>
            ))}
            <Pressable style={styles.calChip}>
              <Text style={styles.calText}>Abrir calendário</Text>
            </Pressable>
          </ScrollView>

          <Text style={styles.section}>Quadras e horários</Text>
          {venue.courts.map((c) => (
            <Pressable
              key={c.id}
              style={[styles.court, courtId === c.id && styles.courtActive]}
              onPress={() => setCourtId(c.id)}
            >
              <Image
                source={require('../../assets/figma/sport-fut-society.png')}
                style={styles.courtThumb}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.courtName}>{c.name}</Text>
                <Text style={styles.courtSport}>{c.sportName}</Text>
              </View>
              <Text style={styles.price}>
                R$ {(c.priceCents / 100).toFixed(0)}
              </Text>
            </Pressable>
          ))}

          <Text style={styles.section}>Horário</Text>
          <Text style={styles.slot}>
            {new Date(slot.startsAt).toLocaleString('pt-BR', {
              weekday: 'short',
              day: '2-digit',
              month: '2-digit',
              hour: '2-digit',
              minute: '2-digit',
            })}{' '}
            –{' '}
            {new Date(slot.endsAt).toLocaleTimeString('pt-BR', {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Text>

          {error ? <Text style={styles.error}>{error}</Text> : null}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          style={[styles.ctaWrap, busy && { opacity: 0.65 }]}
          disabled={busy}
          onPress={() => void requestBooking()}
        >
          <LinearGradient
            colors={[...gradients.brand]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.cta}
          >
            <Text style={styles.ctaText}>
              {busy ? 'Enviando…' : 'Continue'}
            </Text>
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  heroWrap: { position: 'relative' },
  hero: { width: '100%', height: 220, backgroundColor: colors.chipBg },
  backBtn: {
    position: 'absolute',
    top: 52,
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { padding: 20 },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  title: { fontSize: 26, fontWeight: '800', color: colors.ink },
  addr: { marginTop: 6, color: colors.muted, lineHeight: 20 },
  days: { gap: 8, marginTop: 18, paddingRight: 8 },
  dayChip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: 14,
    paddingVertical: 10,
    alignItems: 'center',
    minWidth: 56,
  },
  dayChipActive: {
    borderColor: colors.teal,
    backgroundColor: '#E6FFF7',
  },
  dayLabel: { fontSize: 11, fontWeight: '700', color: colors.muted },
  dayNum: { marginTop: 2, fontSize: 16, fontWeight: '800', color: colors.ink },
  dayLabelActive: { color: colors.tealDark },
  calChip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.md,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  calText: { color: colors.sky, fontWeight: '600', fontSize: 13 },
  section: {
    marginTop: 24,
    marginBottom: 12,
    fontSize: 16,
    fontWeight: '800',
    color: colors.ink,
  },
  court: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 8,
  },
  courtActive: { borderColor: colors.teal, backgroundColor: '#F0FDFA' },
  courtThumb: { width: 52, height: 52, borderRadius: 12 },
  courtName: { fontWeight: '700', color: colors.ink },
  courtSport: { marginTop: 2, color: colors.muted, fontSize: 13 },
  price: { fontWeight: '800', color: colors.tealDark },
  slot: { color: colors.ink, fontWeight: '600' },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 16,
    paddingBottom: 28,
    backgroundColor: 'rgba(255,255,255,0.96)',
  },
  ctaWrap: { borderRadius: radii.pill, overflow: 'hidden' },
  cta: {
    paddingVertical: 16,
    alignItems: 'center',
    borderRadius: radii.pill,
  },
  ctaText: { color: colors.white, fontWeight: '700', fontSize: 16 },
  error: { color: colors.danger, marginTop: 12 },
});
