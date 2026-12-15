import React from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, gradients, radii } from '../theme';

export function BrandWordmark({ size = 36 }: { size?: number }) {
  return (
    <Text style={[styles.wordmark, { fontSize: size, lineHeight: size * 1.15 }]}>
      <Text style={{ color: colors.teal }}>L</Text>
      <Text style={{ color: colors.sky }}>udi</Text>
    </Text>
  );
}

export function BrandMark({ size = 44 }: { size?: number }) {
  return (
    <Image
      source={require('../../assets/figma/logo-mark.png')}
      style={{ width: size, height: size, borderRadius: size * 0.22 }}
      resizeMode="cover"
    />
  );
}

export function GradientButton({
  label,
  onPress,
  busy,
  style,
  textStyle,
}: {
  label: string;
  onPress: () => void;
  busy?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={busy}
      style={({ pressed }) => [
        styles.ctaWrap,
        style,
        pressed && { opacity: 0.9 },
        busy && { opacity: 0.65 },
      ]}
    >
      <LinearGradient
        colors={[...gradients.brand]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={styles.cta}
      >
        {busy ? (
          <ActivityIndicator color={colors.white} />
        ) : (
          <Text style={[styles.ctaText, textStyle]}>{label}</Text>
        )}
      </LinearGradient>
    </Pressable>
  );
}

export function Screen({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return <View style={[styles.screen, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  wordmark: {
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  ctaWrap: {
    borderRadius: radii.pill,
    overflow: 'hidden',
  },
  cta: {
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.pill,
  },
  ctaText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 16,
  },
});
