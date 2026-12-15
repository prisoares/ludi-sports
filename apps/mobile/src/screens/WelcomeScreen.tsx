import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  StatusBar,
  Image,
  SafeAreaView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { brand, colors } from '../theme';
import { BrandWordmark, GradientButton } from '../components/ui';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

export function WelcomeScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        <BrandWordmark size={40} />

        <Image
          source={require('../../assets/figma/welcome-court.png')}
          style={styles.hero}
          resizeMode="contain"
        />

        <Text style={styles.headline}>{brand.tagline}</Text>

        <GradientButton
          label="Criar conta"
          onPress={() => navigation.navigate('CreateAccount')}
          style={styles.cta}
        />

        <Pressable
          onPress={() => navigation.navigate('Login')}
          style={styles.loginRow}
        >
          <Text style={styles.loginMuted}>Já tem uma? </Text>
          <Text style={styles.loginLink}>Fazer login</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 24,
    paddingBottom: 40,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  hero: {
    width: '88%',
    aspectRatio: 1,
    maxHeight: 320,
  },
  headline: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '800',
    color: colors.ink,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  cta: {
    alignSelf: 'stretch',
  },
  loginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  loginMuted: {
    color: colors.ink,
    fontSize: 15,
  },
  loginLink: {
    color: colors.sky,
    fontSize: 15,
    fontWeight: '600',
  },
});
