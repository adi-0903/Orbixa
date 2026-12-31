import React from 'react';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import ArrowRight from 'lucide-react-native/icons/arrow-right';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { OrbixaEmblem } from '@/components/orbixa-ui';

export default function WelcomeIntroScreen() {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const heroHeight = Math.round(height * 0.58);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      {/* Top cinema-grade 3D floating hero */}
      <View style={[styles.heroWrap, { width, height: heroHeight }]}>
        <Image
          source={require('@/assets/images/welcome-hero-3d.jpg')}
          style={{ position: 'absolute', top: 0, left: 0, width, height: heroHeight }}
          resizeMode="cover"
          fadeDuration={0}
          accessibilityLabel="Orbixa 3D floating team collaboration illustration"
        />
        <LinearGradient
          colors={['rgba(19,16,56,0.22)', 'transparent', 'rgba(14,165,233,0.12)']}
          locations={[0, 0.45, 1]}
          style={{ position: 'absolute', top: 0, left: 0, width, height: heroHeight }}
          pointerEvents="none"
        />
      </View>

      {/* Overlapping crisp rounded white sheet */}
      <View
        style={[
          styles.sheet,
          { paddingBottom: Math.max(insets.bottom, 22) + 18 },
        ]}
      >
        <View style={styles.brandRow}>
          <OrbixaEmblem size={34} dark={false} />
          <Text style={styles.brandText}>ORBIXA</Text>
        </View>

        <Text style={styles.headline}>
          Let’s Get Your Team{'\n'}Connected
        </Text>

        <Text style={styles.subtitle}>
          Chat, collaborate, and manage your company in one private workspace.
        </Text>

        <Pressable
          onPress={() => router.push('/login')}
          style={({ pressed }) => [styles.ctaShadow, pressed && { opacity: 0.92, transform: [{ scale: 0.99 }] }]}
          accessibilityRole="button"
          accessibilityLabel="Get Started"
        >
          <LinearGradient
            colors={['#4F46E5', '#7C3AED', '#06B6D4']}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.ctaGrad}
          >
            <Text style={styles.ctaText}>Get Started</Text>
            <ArrowRight size={19} color="#FFFFFF" strokeWidth={2.4} />
          </LinearGradient>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  heroWrap: {
    width: '100%',
    backgroundColor: '#312E81',
    overflow: 'hidden',
  },
  sheet: {
    flex: 1,
    marginTop: -34,
    borderTopLeftRadius: 34,
    borderTopRightRadius: 34,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 26,
    paddingTop: 32,
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#1E1B4B',
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.14,
    shadowRadius: 22,
    elevation: 18,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#4F46E5',
    letterSpacing: 1.8,
  },
  headline: {
    fontSize: 29,
    fontWeight: '800',
    color: '#0F172A',
    textAlign: 'center',
    lineHeight: 35,
    letterSpacing: -0.9,
  },
  subtitle: {
    fontSize: 14.5,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 300,
  },
  ctaShadow: {
    width: '100%',
    borderRadius: 99,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.34,
    shadowRadius: 20,
    elevation: 10,
  },
  ctaGrad: {
    height: 56,
    borderRadius: 99,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  ctaText: {
    fontSize: 16.5,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.2,
  },
});
