import React, { useState } from 'react';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import ScanFace from 'lucide-react-native/icons/scan-face';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { OrbixaEmblem, PrimaryButton } from '@/components/orbixa-ui';
import { useOrbixa } from '@/context/orbixa-context';
import { COLORS, FONTS } from '@/constants/orbixa-theme';

export default function SplashAppLockScreen() {
  const insets = useSafeAreaInsets();
  const { workspace, user, unlockApp, showToast } = useOrbixa();
  const [mode, setMode] = useState<'bio' | 'pin'>('bio');
  const [pin, setPin] = useState('123');

  const handleUnlock = () => {
    unlockApp();
    if (user) {
      showToast('Workspace unlocked.');
      router.replace('/(tabs)');
    } else {
      router.replace('/login');
    }
  };

  const addDigit = (d: string) => {
    if (pin.length >= 6) return;
    const next = pin + d;
    setPin(next);
    if (next.length === 6) {
      setTimeout(() => handleUnlock(), 180);
    }
  };

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <LinearGradient
        colors={['#312E81', '#172554', '#0F172A']}
        locations={[0, 0.48, 1]}
        style={StyleSheet.absoluteFill}
      />

      {/* Orbital hero mark */}
      <View style={[styles.hero, { paddingTop: Math.max(insets.top, 20) + 18 }]}>
        <View style={styles.orbitBox}>
          <Svg width={210} height={210} viewBox="0 0 210 210" fill="none" style={StyleSheet.absoluteFill}>
            <Circle cx="105" cy="105" r="103" stroke="rgba(255,255,255,0.06)" strokeWidth={1} />
            <Circle cx="105" cy="105" r="76" stroke="rgba(255,255,255,0.1)" strokeWidth={1} />
            <Path
              d="M105 29 A76 76 0 0 1 178 82"
              stroke="rgba(129,140,248,0.75)"
              strokeWidth={1.6}
              strokeLinecap="round"
            />
            <Circle cx="178" cy="82" r="3" fill={COLORS.indigoLight} />
          </Svg>
          <View style={styles.emblemGlass}>
            <OrbixaEmblem size={68} dark />
          </View>
        </View>
        <Text style={styles.brand}>Orbixa</Text>
        <Text style={styles.brandSub}>PRIVATE ENTERPRISE MESSAGING</Text>
      </View>

      {/* Bottom lock sheet */}
      <View style={[styles.sheet, { marginBottom: Math.max(insets.bottom, 16) + 8 }]}>
        {mode === 'bio' ? (
          <View style={{ alignItems: 'center' }}>
            <View style={styles.faceRing}>
              <ScanFace size={26} color="#E2E8F0" strokeWidth={1.8} />
            </View>
            <Text style={styles.sheetTitle}>Workspace locked</Text>
            <Text style={styles.sheetSub}>
              Verify your identity to unlock hardware-backed keys for {workspace.name}.
            </Text>
            <PrimaryButton
              label={user ? 'Unlock with Face ID' : 'Continue to Sign In'}
              variant="white"
              onPress={handleUnlock}
              icon={<ScanFace size={18} color={COLORS.obsidian} strokeWidth={2.2} />}
              style={{ width: '100%', marginTop: 20, height: 52 }}
            />
            <Pressable onPress={() => setMode('pin')} style={{ marginTop: 14, padding: 6 }}>
              <Text style={styles.linkText}>Use 6-digit PIN</Text>
            </Pressable>
          </View>
        ) : (
          <View style={{ alignItems: 'center' }}>
            <View style={styles.pinHeader}>
              <Pressable onPress={() => setMode('bio')} style={styles.backInline}>
                <ChevronLeft size={16} color={COLORS.indigoLight} />
                <Text style={styles.linkText}>Face ID</Text>
              </Pressable>
              <Text style={styles.eyebrow}>PASSCODE</Text>
            </View>

            <View style={styles.dotsRow}>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <View key={i} style={[styles.dot, i < pin.length && styles.dotFill]} />
              ))}
            </View>

            <View style={styles.pad}>
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((k, idx) =>
                k === '' ? (
                  <View key={idx} style={styles.keyEmpty} />
                ) : (
                  <Pressable
                    key={idx}
                    onPress={() => (k === '⌫' ? setPin((p) => p.slice(0, -1)) : addDigit(k))}
                    style={({ pressed }) => [styles.key, pressed && { backgroundColor: 'rgba(255,255,255,0.16)' }]}
                  >
                    <Text style={styles.keyTxt}>{k}</Text>
                  </Pressable>
                )
              )}
            </View>

            <PrimaryButton
              label="Unlock Orbixa"
              variant="white"
              onPress={handleUnlock}
              style={{ width: '100%', marginTop: 14, height: 48 }}
            />
          </View>
        )}

        <View style={styles.footerRow}>
          <View style={styles.enclaveRow}>
            <View style={styles.liveDot} />
            <Text style={styles.footerMono}>E2EE · Preview Mode</Text>
          </View>
          <Text style={styles.footerMonoDim}>v1.0</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#1E1B4B',
    justifyContent: 'space-between',
  },
  hero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbitBox: {
    width: 210,
    height: 210,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emblemGlass: {
    width: 84,
    height: 84,
    borderRadius: 24,
    backgroundColor: '#040B20',
    borderWidth: 1,
    borderColor: 'rgba(129,140,248,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  brand: {
    fontSize: 38,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -1.4,
    marginTop: 6,
  },
  brandSub: {
    fontFamily: FONTS.mono,
    fontSize: 10.5,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.48)',
    letterSpacing: 1.4,
    marginTop: 8,
  },
  sheet: {
    marginHorizontal: 14,
    paddingHorizontal: 22,
    paddingTop: 24,
    paddingBottom: 18,
    borderRadius: 28,
    backgroundColor: 'rgba(20,23,34,0.95)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  faceRing: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  sheetTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: -0.4,
  },
  sheetSub: {
    fontSize: 13.5,
    color: COLORS.textDarkDim,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 6,
    maxWidth: 290,
  },
  linkText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: COLORS.indigoLight,
  },
  pinHeader: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  backInline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  eyebrow: {
    fontFamily: FONTS.mono,
    fontSize: 10,
    fontWeight: '700',
    color: '#64748B',
    letterSpacing: 1.2,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 14,
    marginVertical: 14,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 99,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.35)',
  },
  dotFill: {
    backgroundColor: '#FFFFFF',
    borderColor: '#FFFFFF',
  },
  pad: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 8,
    paddingHorizontal: 14,
  },
  key: {
    width: '30%',
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyEmpty: {
    width: '30%',
    height: 44,
  },
  keyTxt: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
    fontFamily: FONTS.mono,
  },
  footerRow: {
    marginTop: 18,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  enclaveRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 99,
    backgroundColor: COLORS.emeraldBright,
  },
  footerMono: {
    fontFamily: FONTS.mono,
    fontSize: 10.5,
    color: COLORS.textDarkDim,
  },
  footerMonoDim: {
    fontFamily: FONTS.mono,
    fontSize: 10.5,
    color: '#64748B',
  },
});
